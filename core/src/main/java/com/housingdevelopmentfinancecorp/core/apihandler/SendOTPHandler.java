package com.housingdevelopmentfinancecorp.core.apihandler;

import java.security.SecureRandom;
import java.util.UUID;

import com.housingdevelopmentfinancecorp.core.services.*;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.SEND_OTP })
public class SendOTPHandler implements APIHandlerService {
	@Reference
	private HttpService httpService;
	@Reference
	private HdfcConfigService hdfcConfigService;

	@Reference
	private OTPService otpService;

	@Reference
	private APIHandlerServiceFactory apiHandlerServiceFactory;
	@Reference
	LoggerServiceHelper loggerServiceHelper;


	private final Logger log= LoggerFactory.getLogger(this.getClass());

	@Override
	public boolean validateRequest(JsonObject reqBody) throws ValidationException {
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		if (mobileNo.isEmpty() || !ValidationUtils.isValidNRIMobile(mobileNo)) {
			throw new ValidationException("Invalid mobileNo", -1);
		}

		String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME)).getAsString();
		if (formName.isEmpty() || !ValidationUtils.isValidAlphanumeric(formName)) {
			throw new ValidationException("Invalid formName", -1);
		}
		return true;
	}

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendOTPHandler.class);
		String formName = reqBody.has(Literals.SmtpConstants.FORM_NAME)
				? reqBody.get(Literals.SmtpConstants.FORM_NAME).getAsString()
				: "";
		log.debug("Send OTP Handler Form Name -->{}", formName);
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		loggerService.debug("Send OTP Handler MobileNo -->{}"+mobileNo,true);
		String countrycode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("countryCode")).getAsString();
		log.debug("Send OTP Handler Country code -->{}", countrycode);
		String currentDate = otpService.getDateStringByTimeZone("", HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT_1);

		if (otpService.getOTPFormList().isEmpty() || !otpService.getOTPFormList().contains(formName)) {
			throw new ServiceException("OTP service is not enabled.");
		}
		/*
		 * Check existing otp record using formName and mobile number
		 */
		String query = "SELECT * FROM otp_info WHERE form_type='" + formName + "' AND mobile_number = '" + mobileNo
				+ "' And created_on >= '" + currentDate + "' - INTERVAL " + otpService.getRateLimitTimespan()
				+ " MINUTE ORDER BY id DESC LIMIT 1;";
		loggerService.debug("Send OTP HandlerCheck existing otp record query -->{}"+ query,true);
		JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setIdentifier(DBConstants.DBIdentifiers.OTP_INFO)
				.setQuery(query).setOperationType(DBConstants.OperationType.SELECT).build();
		loggerService.debug("Send OTP DB Request -->{}"+ dbRequest,true);
		dbRequest.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
		APIHandlerService apiHandlerService = apiHandlerServiceFactory
				.getAPIHandlerServiceProvider(Literals.Handlers.AWS_LAMBDA_API);
		loggerService.debug("Send OTP DB Request -->{}"+dbRequest,true);
		String dbResp = apiHandlerService.executeCall(dbRequest);

		/*
		 * Read existing record data
		 */
		log.debug("Send OTP DB Response -->{}", dbResp);
		JsonObject dbReqObj = JsonUtility.parseAsJsonObject.apply(dbResp).getAsJsonObject();
		log.debug("Send OTP Read Response  -->{}", dbReqObj);
		JsonObject responseJson = JsonUtility.getIfJsonObject.apply(dbReqObj.get(Literals.HTTPConstants.RESPONSE_JSON))
				.getAsJsonObject();
		log.debug("Send OTP Read ResponseJson  -->{}", responseJson);
		String operationStatus = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.OPERATION_STATUS))
				.getAsString();
		log.debug("Send OTP get Operation Status  -->{}", operationStatus);
		if (operationStatus.equalsIgnoreCase("FAILURE")) {
			log.error(JsonUtility.getIfJsonPrimitive.apply(dbReqObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
			throw new ServiceException("OTP API failed", -1);
		}
		String resultStr = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.RESULT)).getAsString();
		JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();

		String otp = String.valueOf(100000 + new SecureRandom().nextInt(900000));
		String date = otpService.getDateStringByTimeZone("", HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT);
		JsonObject insertDBRequest = new JsonObject();
		int otpCount = 1;
		String referenceID = UUID.randomUUID().toString();
		/*
		 * If existing record available create/update record
		 */
		if (result.size() < 1) {
			insertDBRequest.addProperty(Literals.OTPServiceConstants.OTP, otp);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.OTP_COUNT, String.valueOf(otpCount));
			insertDBRequest.addProperty(Literals.OTPServiceConstants.MOBILE_NUMBER, mobileNo);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.FORM_TYPE, formName);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.REFERENCE_ID, referenceID);
			insertDBRequest.addProperty("invalid_attempt", "0");
			insertDBRequest.addProperty(Literals.OTPServiceConstants.CREATED_ON, date);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.OTP_EXPIRED_ON, otpService.getDateStringByTimeZone(
					otpService.getOtpValidityTime(), HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT_1));
			insertDBRequest.addProperty(Literals.OTPServiceConstants.MODIFIED_ON, date);

			dbRequest = DatabaseServiceModel.Builder.builder().setData(insertDBRequest)
					.setOperationType(DBConstants.OperationType.INSERT)
					.setIdentifier(DBConstants.DBIdentifiers.OTP_INFO).build();
			log.debug("Send OTP Data Insert Request -->{}", dbRequest);
		} else {
			JsonObject otpObj = result.get(0).getAsJsonObject();
			otpCount = JsonUtility.getIfJsonPrimitive.apply(otpObj.get(Literals.OTPServiceConstants.OTP_COUNT))
					.getAsInt() + 1;
			if (otpCount > Integer.parseInt(otpService.getOtpRateLimit())) {
				throw new ServiceException(OTPService.TOO_MANY_ATTEMPTS);
			}

			String existingRefID = JsonUtility.getIfJsonPrimitive
					.apply(otpObj.get(Literals.OTPServiceConstants.REFERENCE_ID)).getAsString();
			insertDBRequest.addProperty(Literals.OTPServiceConstants.OTP, otp);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.OTP_COUNT, String.valueOf(otpCount));
			insertDBRequest.addProperty(Literals.OTPServiceConstants.MOBILE_NUMBER, mobileNo);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.FORM_TYPE, formName);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.REFERENCE_ID, referenceID);
			insertDBRequest.addProperty(Literals.OTPServiceConstants.MODIFIED_ON, date);
			insertDBRequest.addProperty("invalid_attempt", "0");
			insertDBRequest.addProperty(Literals.OTPServiceConstants.IS_OTP_VERIFIED, "N");
			insertDBRequest.addProperty(Literals.OTPServiceConstants.OTP_EXPIRED_ON, otpService.getDateStringByTimeZone(
					otpService.getOtpValidityTime(), HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT));
			JsonObject conditionObject = new JsonObject();
			conditionObject.addProperty(Literals.OTPServiceConstants.MOBILE_NUMBER, mobileNo);
			conditionObject.addProperty(Literals.OTPServiceConstants.FORM_TYPE, formName);
			conditionObject.addProperty(Literals.OTPServiceConstants.REFERENCE_ID, existingRefID);
			dbRequest = DatabaseServiceModel.Builder.builder().setData(insertDBRequest)
					.setOperationType(DBConstants.OperationType.UPDATE).setCondition(conditionObject)
					.setConditionType(DBConstants.ConditionType.AND).setIdentifier(DBConstants.DBIdentifiers.OTP_INFO)
					.build();
			log.debug("Send OTP Data Update Request -->{}", dbRequest);
		}

		dbRequest.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
		loggerService.debug("Send OTP db Request -->{}"+ dbRequest,true);
		String insertDBResp = apiHandlerService.executeCall(dbRequest);
		log.debug("Send OTP db Response -->{}", dbRequest);
		dbReqObj = JsonUtility.parseAsJsonObject.apply(insertDBResp).getAsJsonObject();
		responseJson = JsonUtility.getIfJsonObject.apply(dbReqObj.get(Literals.HTTPConstants.RESPONSE_JSON))
				.getAsJsonObject();
		operationStatus = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.OPERATION_STATUS))
				.getAsString();
		if (operationStatus.equalsIgnoreCase("FAILURE")) {
			log.error(JsonUtility.getIfJsonPrimitive.apply(dbReqObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
			throw new ServiceException("Insert in OTP API failed", -1);
		}

		if (!countrycode.isEmpty()) {
			reqBody.addProperty(Literals.CommonApiConstantFE.MOBILENO, countrycode + mobileNo);
		}
		reqBody.addProperty(Literals.CommonApiConstantBE.REFERENCE_ID, referenceID);
		reqBody.addProperty(Literals.OTPServiceConstants.OTP, otp);
		reqBody.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.SEND_SMS_API);
		/* call send SMS service */
		APIHandlerService apiHandlerService1 = apiHandlerServiceFactory
				.getAPIHandlerServiceProvider(Literals.Handlers.SEND_SMS_API);
		log.debug("Send OTP req body -->{}", reqBody);
		return apiHandlerService1.executeCall(reqBody);
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) {
		JsonObject root = new JsonObject();
		root.addProperty(Literals.CommonApiConstantFE.MOBILENO,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO)).getAsString());
		root.addProperty(Literals.CommonApiConstantFE.API_NAME,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.API_NAME)).getAsString());
		root.addProperty(Literals.AuctionPropertyFE.REQUEST_NUMBER,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.REQUEST_NUMBER)).getAsString());
		root.addProperty(Literals.SmtpConstants.FORM_NAME,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME)).getAsString());
		return root.toString();
	}
}