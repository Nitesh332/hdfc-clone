package com.housingdevelopmentfinancecorp.core.apihandler;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.TimeZone;
import javax.jcr.RepositoryException;

import com.housingdevelopmentfinancecorp.core.http.APIResponse;
import com.housingdevelopmentfinancecorp.core.services.*;
import com.housingdevelopmentfinancecorp.core.services.impl.SmtpServiceImpl;
import org.apache.sling.api.resource.LoginException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.LMS_LEAD_PUSH })
public class LeadPushAPIHandler implements APIHandlerService {
	private static final Logger log = LoggerFactory.getLogger(LeadPushAPIHandler.class);
	@Reference
	private HttpService httpService;

	@Reference
	private HdfcConfigService hdfcConfigService;
	@Reference
	private AuthAPIService authAPIService;
	private Map<String, String> configMap;
	@Reference
	private OTPService otpService;

	@Reference
	private HDFCCommonService hdfcCommonService;

	@Reference
	private GenerateSequenceNoService generateSequenceNoService;

	@Reference
	private APIHandlerServiceFactory apiHandlerServiceFactory;
	@Reference
	private ValidateRequestService validateRequestService;
	@Reference
	LoggerServiceHelper loggerServiceHelper;


	@Override
	public boolean validateRequest(JsonObject reqBody) throws ValidationException {
		return validateRequestService.getValidateRequest(reqBody);
	}

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		Boolean enable=true;
		String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME)).getAsString();
		String otpValue = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSBE.OTP_VALUE))
				.getAsString();
		String enableType=JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSBE.ENABLE)).getAsString();
		if(enableType.equalsIgnoreCase("true")){
			enable=false;
		}
		String response="";
		if (!otpService.getOTPFormList().isEmpty() && otpService.getOTPFormList().contains(formName)
				&& !otpValue.isEmpty()) {
			APIHandlerService apiHandlerService = apiHandlerServiceFactory
					.getAPIHandlerServiceProvider(Literals.Handlers.VALIDATE_OTP);
			response=apiHandlerService.executeCall(reqBody);
		}
		JsonObject responseObject=new JsonObject();
		if(enable) {
			 responseObject = httpService.executeAPICall(reqBody);
		}else {
			JsonObject responseData=JsonUtility.parseAsJsonObject.apply(response).getAsJsonObject();
			responseObject.addProperty("otpVerify",responseData.get("otpVerify").getAsString());

			return APIResponse.Builder.builder().setStatusSuccess().setStatusCode(200).setResponse(responseObject)
					.build().toString();
		}
		if (Objects.isNull(responseObject)) {
			throw new ServiceException("Returned an empty response");
		}
		return responseObject.toString();
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(LeadPushAPIHandler.class);
		String title = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.TITLE))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.NAME))
				.getAsString();
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		String resiNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.RESINO)).getAsString();
		String emailID = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.EMAIL_ID))
				.getAsString();
		String dob = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.DOB)).getAsString();
		String age = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.AGE)).getAsString();
		String residentType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.RESIDENTTYPE))
				.getAsString();
		String monthlyIncome = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.MONTHLYINCOME))
				.getAsString();
		String employerName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.EMPLOYERNAME))
				.getAsString();
		String addresslineInfo1 = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.AuctionPropertyFE.ADDRESS_LINE_INFO1)).getAsString();
		String addresslineInfo2 = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.AuctionPropertyFE.ADDRESS_LINE_INFO2)).getAsString();
		String addresslineInfo3 = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.LeadPushFE.ADDRESS_LINE_INFO3)).getAsString();
		String addresslineInfo4 = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.LeadPushFE.ADDRESS_LINE_INFO4)).getAsString();
		String city = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.CITY))
				.getAsString();
		String occupation = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.OCCUPATION))
				.getAsString();
		String loanPurpose = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.LOANPURPOSE))
				.getAsString();
		String propSelected = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.PROP_SELECTED))
				.getAsString();
		String propLocation = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.PROPLOCATION))
				.getAsString();
		String propType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.PROPTYPE)).getAsString();
		String loanAmount = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.LOANAMOUNT))
				.getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();
		String referenceType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.REFERENCETYPE))
				.getAsString();
		String country = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.COUNTRY))
				.getAsString();
		String product = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.PRODUCT)).getAsString();
		String urlName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.URLNAME)).getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyBE.PINCODE)).getAsString();
		String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME))
				.getAsString();
		String isdCode=JsonUtility.getIfJsonPrimitive.apply(reqBody.get("isdCode")).getAsString();
		String officesInMiddleEast = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.LeadPushFE.OFFICES_IN_MIDDLE_EAST)).getAsString();
		String loanType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.LeadPushFE.LOAN_TYPE))
				.getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		String loanTerm = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("loanTerm")).getAsString();
		/** 3rd party request body creation **/
		JsonObject root = new JsonObject();
		root.addProperty(Literals.LeadPushBE.CUST_OFFICES_IN_MIDDLE_EAST, officesInMiddleEast);
		root.addProperty(Literals.LeadPushBE.CUST_TITLE, title);
		root.addProperty(Literals.LeadPushBE.CUST_NAME, name);
		root.addProperty(Literals.LeadPushBE.CUST_MOBILE, mobileNo);
		root.addProperty(Literals.LeadPushBE.CUST_RESI_NO, resiNo);
		root.addProperty(Literals.LeadPushBE.CUST_EMAIL_ID, emailID);
		root.addProperty(Literals.LeadPushBE.CUST_DOB, dob);
		root.addProperty(Literals.LeadPushBE.CUST_AGE, age);
		root.addProperty(Literals.LeadPushBE.CUST_RESIDENTTYPE, !residentType.isEmpty() ? residentType : "HDFC_SITE");
		root.addProperty(Literals.LeadPushBE.CUST_OCCUPATION, occupation);
		root.addProperty(Literals.LeadPushBE.CUST_MONTHLY_INCOME, monthlyIncome);
		root.addProperty(Literals.LeadPushBE.CUST_EMPLOYERNAME, employerName);
		root.addProperty(Literals.LeadPushBE.CUST_ADDR_INFO_INFO1, addresslineInfo1);
		root.addProperty(Literals.LeadPushBE.CUST_ADDR_INFO_INFO2, addresslineInfo2);
		root.addProperty(Literals.LeadPushBE.CUST_ADDR_INFO_INFO3, addresslineInfo3);
		root.addProperty(Literals.LeadPushBE.CUST_ADDR_INFO_INFO4, addresslineInfo4);
		root.addProperty(Literals.LeadPushBE.CUST_CITY, city);
		root.addProperty(Literals.LeadPushBE.CUST_LOAN_PURPOSE, !loanPurpose.isEmpty() ? loanPurpose : "NEW");
		root.addProperty(Literals.LeadPushBE.CUST_PROP_SELECTED, propSelected);
		root.addProperty(Literals.LeadPushBE.CUST_PROPLOCATION, propLocation);
		root.addProperty(Literals.LeadPushBE.CUST_PROPTYPE, propType);
		root.addProperty(Literals.LeadPushBE.CUST_LOANAMT, loanAmount);
		root.addProperty(Literals.LeadPushBE.CUST_SOURCE, source);
		root.addProperty(Literals.LeadPushBE.CUST_SUB_SOURCE, subSource);
		root.addProperty(Literals.LeadPushBE.CUST_TERM_SOURCE, termSource);
		root.addProperty(Literals.LeadPushBE.CUST_REF_TYPE, !referenceType.isEmpty() ? referenceType : "HDFC_SITE");
		root.addProperty(Literals.LeadPushBE.CUST_COUNTRY, country);
		root.addProperty(Literals.LeadPushBE.CUST_PRODUCT, product);
		root.addProperty(Literals.LeadPushBE.URL_NAME, urlName);
		root.addProperty(Literals.LeadPushBE.CUST_PINCODE, pincode);
		root.addProperty(Literals.LeadPushBE.VOICE_CONSENT_DT,
				getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
		root.addProperty(Literals.LeadPushBE.SMS_CONSENT_DT,
				getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
		root.addProperty(Literals.LeadPushBE.WHATSAPP_CONSENT_DT,
				getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
		root.addProperty(Literals.LeadPushBE.WHATSAPP_FLAG, "Y");
		root.addProperty(Literals.LeadPushBE.VOICE_FLAG, "Y");
		root.addProperty(Literals.LeadPushBE.SMS_FLAG, "Y");
		root.addProperty(Literals.LeadPushBE.CUST_LOAN_TERM, loanTerm);
		root.addProperty(Literals.LeadPushBE.CUST_LOAN_TYPE, loanType);
		root.addProperty(HdfcHomeLoanConstants.CONSENT_CONTENT, consentContent);
		root.addProperty("cust_isd_code",isdCode);
		loggerService.debug("Lead push API Request Object -->{}"+ root,true);
		/** Generate sequence no **/
		String sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.LMS);
		root.addProperty(Literals.CommonApiConstantBE.REF_ID, sequenceNo);
		loggerService.debug("Lead push API Request Object -->{}"+ root,true);
		reqBody.addProperty(Literals.CommonApiConstantBE.REF_ID, sequenceNo);

		/** DB insertion call - start **/
			try {
				JsonObject leadPushDbObj = reqBody.deepCopy();
				leadPushDbObj.addProperty(DBConstants.Columns.REQUEST, root.toString());
				JsonObject dbObject = validateRequestService.generateDBDataJson(leadPushDbObj);
				dbObject.addProperty(Literals.LeadPushBE.WHATSAPP_CONSENT_FLAG, "Y");
				dbObject.addProperty(DBConstants.Columns.WHATSAPP_CONSENT_DT,
						getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
				dbObject.addProperty(DBConstants.Columns.VOICE_CONSENT_DT,
						getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
				dbObject.addProperty(Literals.LeadPushBE.VOICE_CONSENT_FLAG, "Y");
				dbObject.addProperty(Literals.LeadPushBE.SMS_CONSENT_FLAG, "Y");
				dbObject.addProperty(DBConstants.Columns.SMS_CONSENT_DT,
						getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));


				JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setData(dbObject).setIdentifier(formName)
						.setOperationType(DBConstants.OperationType.INSERT).build();
				JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbRequest);
				log.debug("Lead push dbRequest Object -->{}", dbRequest);
				String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get("operationStatus"))
						.getAsString();
				if (operationStatus.equalsIgnoreCase("FAILURE")) {
					log.error(
							JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
					throw new ServiceException(Literals.Response.INSERTION_IN_LMS_API_FAILED, -1);
				}
				String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
				JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
				if (result.size() < 1) {
					throw new ServiceException(Literals.Response.INSERTION_IN_LMS_API_FAILED, -1);
				}
				long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
				if (insertStatus < 1) {
					throw new ServiceException(Literals.Response.INSERTION_IN_LMS_API_FAILED, -1);
				}
				reqBody.addProperty("dbInsertId", insertStatus);
				log.info("Insert status of LMS API --> {}", insertStatus);
				/** DB insertion call - end **/

			} catch (RuntimeException | LoginException | RepositoryException e) {
				throw new ServiceException("Lead Push deserialization failed", -1);
			}
	loggerService.info(LogMessageFormat.apiHttpRequest(root.toString()),true);
		return root.toString();
	}

	@Override
	public String getAPIURL(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(LeadPushAPIHandler.class);
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("lmsPushLeadUrl")) {
			String url = this.configMap.get("lmsPushLeadUrl");
			loggerService.info(LogMessageFormat.apiHttpURL(url),true);
			return url;
		}
		throw new ServiceException("API URL not found.");
	}

	@Override
	public String handleAPIResponse(JsonObject reqBody, String response) throws ServiceException {
		JsonObject respObj = JsonUtility.parseAsJsonObject.apply(response).getAsJsonObject();
		respObj.addProperty(Literals.CommonApiConstantFE.REF_NO_LEN,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantBE.REF_ID)).getAsString());
		response = respObj.toString();
			try {
				String returnCode = JsonUtility.getIfJsonPrimitive.apply(respObj.get(DBConstants.RETURN_CODE))
						.getAsString();
				String returnMessage = JsonUtility.getIfJsonPrimitive.apply(respObj.get(DBConstants.RETURN_MESSAGE))
						.getAsString();
				String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME))
						.getAsString();
				/** Update response in DB - start **/
				JsonObject data = new JsonObject();
				data.addProperty(DBConstants.Columns.RETURN_CODE, returnCode);
				data.addProperty(DBConstants.Columns.RETURN_MESSAGE, returnMessage);
				data.addProperty(DBConstants.Columns.RESPONSE, response);
				log.debug("Update request for  lead push LMS -> {}", data);
				JsonObject cond = new JsonObject();
				cond.addProperty(DBConstants.Columns.ID,
						JsonUtility.getIfJsonPrimitive.apply(reqBody.get(DBConstants.DB_INSERT_ID)).getAsString());
				JsonObject dbReqObj = DatabaseServiceModel.Builder.builder().setIdentifier(formName).setData(data)
						.setOperationType(DBConstants.OperationType.UPDATE).setCondition(cond)
						.setConditionType(DBConstants.ConditionType.AND).build();
				log.debug("Lead push  update request Object -->{}", dbReqObj);
				JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbReqObj);
				log.debug("Lead push  update Response Object -->{}", jsonObject);
				String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
						.getAsString();
				log.debug("Lead push  update Opertation Status -->{}", operationStatus);
				if (operationStatus.equalsIgnoreCase("FAILURE")) {
					log.error(
							JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
					throw new ServiceException(Literals.Response.UPDATION_IN_LMS_API_FAILED, -1);
				}
				String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
				JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
				if (result.size() < 1) {
					throw new ServiceException(Literals.Response.UPDATION_IN_LMS_API_FAILED, -1);
				}
				int updateStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsInt();
				if (updateStatus < 1) {
					throw new ServiceException(Literals.Response.UPDATION_IN_LMS_API_FAILED, -1);
				}
				/** Update response in DB - end **/

			} catch (RuntimeException e) {
				log.error("Lead Push API Update Record Exception --> {}", e.getMessage());
			}
		return response;
	}

	@Override
	public Map<String, String> getAPIHeader() throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		Map<String, String> headerMap = new HashMap<>();
		try {
			headerMap.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
			this.configMap = hdfcConfigService.getHdfcConfig();
			if (Objects.nonNull(this.configMap) && configMap.containsKey("lmsPushLeadKey")) {
				headerMap.put(Literals.HTTPConstants.X_API_KEY, this.configMap.get("lmsPushLeadKey"));
			}

			headerMap.put(Literals.HTTPConstants.AUTHORIZATION, "Bearer  " + authAPIService.getAuthToken());
			loggerService.info(LogMessageFormat.apiHttpHeaders(headerMap),true);
			return headerMap;
		} catch (ServiceException | LoginException | RepositoryException e) {
			log.error("getAPIHeader Exception --> {}", e.getMessage());
			throw new ServiceException("Auth API Exception");
		}
	}

	public static String getDateStringByTimeZone(String timeZone, String format)
			throws IllegalArgumentException, NullPointerException {
		Objects.requireNonNull(timeZone, "Time Zone cannot be null");
		Objects.requireNonNull(format, "Date format cannot be null");
		Date date = new Date();
		SimpleDateFormat dateFormat = new SimpleDateFormat(format);
		dateFormat.setTimeZone(TimeZone.getTimeZone(timeZone));
		return dateFormat.format(date);
	}
}
