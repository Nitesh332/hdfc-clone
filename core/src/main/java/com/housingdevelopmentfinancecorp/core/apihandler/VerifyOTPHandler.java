package com.housingdevelopmentfinancecorp.core.apihandler;

import java.text.ParseException;
import java.text.SimpleDateFormat;

import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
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
import com.housingdevelopmentfinancecorp.core.services.HttpService;
import com.housingdevelopmentfinancecorp.core.services.OTPService;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.VALIDATE_OTP })
public class VerifyOTPHandler implements APIHandlerService {

	@Reference
	private HttpService httpService;

	@Reference
	private OTPService otpService;

	@Reference
	private APIHandlerServiceFactory apiHandlerServiceFactory;

	private Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	LoggerServiceHelper loggerServiceHelper;

	@Override
	public boolean validateRequest(JsonObject reqBody) throws ValidationException {
		String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("formName")).getAsString();
		if (formName.isEmpty()) {
			throw new ValidationException("Invalid formName");
		}

		String otpValue = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("otpValue")).getAsString();
		if (otpValue.isEmpty()) {
			throw new ValidationException("Invalid otpValue");
		}

		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		if (mobileNo.isEmpty() || !ValidationUtils.isValidNRIMobile(mobileNo)) {
			throw new ValidationException("Invalid mobileNo", -1);
		}

		String referenceId = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.CommonApiConstantBE.REFERENCE_ID)).getAsString();
		if (referenceId.isEmpty() || !ValidationUtils.isValidAlphanumeric(referenceId)) {
			throw new ValidationException("Invalid referenceId", -1);
		}
		return true;
	}

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(VerifyOTPHandler.class);
		if (!this.validateRequest(reqBody)) {
			throw new ServiceException("API validation failed");
		}
		String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("formName")).getAsString();
		LOGGER.debug("Verify OTP Handler Form Name -->{}", formName);
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("mobileNo")).getAsString();
		loggerService.debug("Verify OTP Handler MobileNo -->{}"+ mobileNo,true);
		String referenceID = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("referenceId")).getAsString();
		LOGGER.debug("Verify OTP Handler referenceID -->{}", referenceID);
		if (otpService.getOTPFormList().isEmpty() || !otpService.getOTPFormList().contains(formName)) {
			throw new ServiceException("OTP service is not enabled.");
		}
		String query = "SELECT * FROM otp_info WHERE form_type='" + formName + "' AND mobile_number = '" + mobileNo
				+ "' AND reference_id = '" + referenceID + "'";
		loggerService.debug(Literals.Response.VERIFY_OTP_HANDLER_CHECK_EXISTING_OTP_RECORD_QUERY+ query,true);
		JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setIdentifier("otp_info")
				.setOperationType(DBConstants.OperationType.SELECT).setQuery(query).build();
		dbRequest.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
		loggerService.debug(Literals.Response.VERIFY_OTP_HANDLER_CHECK_EXISTING_OTP_RECORD_QUERY+ dbRequest,true);
		APIHandlerService apiHandlerService = apiHandlerServiceFactory
				.getAPIHandlerServiceProvider(Literals.Handlers.AWS_LAMBDA_API);
		loggerService.debug(Literals.Response.VERIFY_OTP_HANDLER_CHECK_EXISTING_OTP_RECORD_QUERY+dbRequest,true);
		String dbResp = apiHandlerService.executeCall(dbRequest);
		LOGGER.debug("Verify OTP DB Response -->{}", dbResp);
		JsonObject dbReqObj = JsonUtility.parseAsJsonObject.apply(dbResp).getAsJsonObject();
		LOGGER.debug("Verify OTP Read Response  -->{}", dbReqObj);
		JsonObject responseJson = JsonUtility.getIfJsonObject.apply(dbReqObj.get("responseJson")).getAsJsonObject();
		LOGGER.debug("Verify OTP Read ResponseJson  -->{}", responseJson);
		String operationStatus = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.OPERATION_STATUS))
				.getAsString();
		LOGGER.debug("Verify OTP get Operation Status  -->{}", operationStatus);
		if (operationStatus.equalsIgnoreCase("FAILURE")) {
			log.error(JsonUtility.getIfJsonPrimitive.apply(dbReqObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
			throw new ServiceException("Validation API failed", -1);
		}
		String resultStr = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.RESULT)).getAsString();
		JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
		if (result.size() < 1) {
			log.error(JsonUtility.getIfJsonPrimitive.apply(dbReqObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
			throw new ServiceException("Validation API failed", -1);
		}
		JsonObject data = result.get(0).getAsJsonObject();
		int invalidateAttempt = JsonUtility.getIfJsonPrimitive.apply(data.get("invalid_attempt")).getAsInt();
		String otp = JsonUtility.getIfJsonPrimitive.apply(data.get("otp")).getAsString();
		String isOTPVerified = JsonUtility.getIfJsonPrimitive.apply(data.get("is_otp_verified")).getAsString();
		String otpExpiredOn = JsonUtility.getIfJsonPrimitive.apply(data.get("otp_expired_on")).getAsString();
		String otpValue = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("otpValue")).getAsString();
		SimpleDateFormat sdf = new SimpleDateFormat(HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT);
			try {
				if (sdf.parse(otpExpiredOn).compareTo(sdf
						.parse(otpService.getDateStringByTimeZone("", HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT))) != 1) {
					throw new ServiceException(OTPService.EXPIRED);
				}
			} catch (ParseException e) {
				throw new ServiceException(OTPService.EXPIRED);
			}

		if (invalidateAttempt >= otpService.getInvalidAttempt()) {
			throw new ServiceException("You have exceeded the OTP verification attempts. Please try after sometime.");
		}
		if (isOTPVerified.equalsIgnoreCase("Y")) {
			throw new ServiceException(OTPService.EXPIRED);
		}
		boolean isValidOTP = false;
		if (otpValue.equalsIgnoreCase(otp)) {
			isValidOTP = true;
		}
		invalidateAttempt = invalidateAttempt + 1;
		isOTPVerified = isValidOTP ? "Y" : "N";
		JsonObject dataJson = new JsonObject();
		String date = otpService.getDateStringByTimeZone("", HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT);
		dataJson.addProperty("reference_id", referenceID);
		dataJson.addProperty("mobile_number", mobileNo);
		dataJson.addProperty("form_type", formName);
		dataJson.addProperty("is_otp_verified", isOTPVerified);
		dataJson.addProperty("otp_verified_on",
				otpService.getDateStringByTimeZone("", HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT_1));
		dataJson.addProperty("invalid_attempt", String.valueOf(invalidateAttempt));
		dataJson.addProperty("modified_on", date);

		JsonObject conditionObject = new JsonObject();
		conditionObject.addProperty("mobile_number", mobileNo);
		conditionObject.addProperty("form_type", formName);
		conditionObject.addProperty("reference_id", referenceID);
		dbRequest = DatabaseServiceModel.Builder.builder().setData(dataJson)
				.setOperationType(DBConstants.OperationType.UPDATE).setCondition(conditionObject)
				.setConditionType(DBConstants.ConditionType.AND).setIdentifier("otp_info").build();
		dbRequest.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
		LOGGER.debug("Verify OTP Data Update Request -->{}", dbRequest);
		dbResp = apiHandlerService.executeCall(dbRequest);
		LOGGER.debug("Verify OTP Data Update Response -->{}", dbResp);
		dbReqObj = JsonUtility.parseAsJsonObject.apply(dbResp).getAsJsonObject();
		responseJson = JsonUtility.getIfJsonObject.apply(dbReqObj.get("responseJson")).getAsJsonObject();
		responseJson.addProperty("otpVerify",isValidOTP);
		if (!isValidOTP) {
			throw new ServiceException(OTPService.INVAILD_OTP);
		}
		return responseJson.toString();
	}
}
