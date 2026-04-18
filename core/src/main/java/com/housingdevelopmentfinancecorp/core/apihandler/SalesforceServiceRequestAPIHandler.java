package com.housingdevelopmentfinancecorp.core.apihandler;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.TimeZone;

import javax.jcr.RepositoryException;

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
import com.housingdevelopmentfinancecorp.core.services.AuthAPIService;
import com.housingdevelopmentfinancecorp.core.services.GenerateSequenceNoService;
import com.housingdevelopmentfinancecorp.core.services.HDFCCommonService;
import com.housingdevelopmentfinancecorp.core.services.HdfcAllSaleforceApiConfigService;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;
import com.housingdevelopmentfinancecorp.core.services.HttpService;
import com.housingdevelopmentfinancecorp.core.services.ValidateRequestService;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.SALESFORCE_SERVICE_REQUEST_API })
public class SalesforceServiceRequestAPIHandler implements APIHandlerService {
	private static final Logger log = LoggerFactory.getLogger(SalesforceServiceRequestAPIHandler.class);
	@Reference
	private HttpService httpService;

	@Reference
	private HdfcConfigService hdfcConfigService;

	@Reference
	private HdfcAllSaleforceApiConfigService hdfcAllSaleforceApiConfigService;

	@Reference
	private APIHandlerServiceFactory apiHandlerServiceFactory;

	@Reference
	private AuthAPIService authAPIService;
	@Reference
	private HDFCCommonService hdfcCommonService;

	@Reference
	private GenerateSequenceNoService generateSequenceNoService;

	private Map<String, String> configMap;
	@Reference
	private ValidateRequestService validateRequestService;

	@Override
	public boolean validateRequest(JsonObject reqBody) throws ValidationException {
		return validateRequestService.getValidateRequest(reqBody);
	}

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		if (Objects.isNull(reqBody)) {
			throw new ServiceException("Request can't be null");
		}
		JsonObject responseObject = httpService.executeAPICall(reqBody);
		if (Objects.isNull(responseObject)) {
			throw new ServiceException("Returned an empty response");
		}
		return responseObject.toString();
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) throws ServiceException {
		String hdfcDashCaseType = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceServiceRequestFE.HDFC_DASH_CASE_TYPE)).getAsString();
		String hdfcDashCategory = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceServiceRequestFE.HDFC_DASH_CATEGORY)).getAsString();
		String hdfcDashSubCategory = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceServiceRequestFE.HDFC_DASH_SUB_CATEGORY)).getAsString();
		String description = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceServiceRequestFE.DESCRIPTION)).getAsString();
		String hdfcDashFileNumberText = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceServiceRequestFE.HDFC_DASH_FILE_NUMBER_TEXT)).getAsString();
		String origin = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceServiceRequestFE.ORIGIN))
				.getAsString();
		String hdfcDashMode = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceLMSFE.HDFC_DASH_MODE)).getAsString();
		String hdfcDashSubMode = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SalesforceServiceRequestFE.HDFCDASHSUBMODE)).getAsString();
		String status = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceServiceRequestFE.STATUS))
				.getAsString();
		String formName = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME)).getAsString();

		JsonObject root = new JsonObject();
		String sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.SF);
		reqBody.addProperty(Literals.CommonApiConstantBE.REF_ID, sequenceNo);
		root.addProperty(Literals.SalesforceServiceRequestBE.HDFC_DASH_CASE_TYPE_C, hdfcDashCaseType);
		root.addProperty(Literals.SalesforceServiceRequestBE.HDFC_DASH_CATEGORY_C, hdfcDashCategory);
		root.addProperty(Literals.SalesforceServiceRequestBE.HDFC_DASH_SUB_CATEGORY_C, hdfcDashSubCategory);
		root.addProperty(Literals.SalesforceServiceRequestBE.DESCRIPTION, description);
		root.addProperty(Literals.SalesforceServiceRequestBE.HDFC_DASH_FILE_NUMBERTEXT_C, hdfcDashFileNumberText);
		root.addProperty(Literals.SalesforceServiceRequestBE.ORIGIN,
				origin.isEmpty() ? Literals.SalesforceServiceRequestBE.WEB : origin);
		root.addProperty(Literals.SalesforceServiceRequestBE.HDFC_DASH_MODE_C,
				hdfcDashMode.isEmpty() ? Literals.CommonApiConstantBE.WEBSITE : hdfcDashMode);
		root.addProperty(Literals.SalesforceServiceRequestBE.HDFC_DASH_SUB_MODE_C,
				hdfcDashSubMode.isEmpty() ? Literals.SalesforceServiceRequestBE.QUERIES_WEBSITE : hdfcDashSubMode);
		root.addProperty(Literals.SalesforceServiceRequestBE.SUBJECT,
				hdfcDashCaseType.isEmpty() ? Literals.SalesforceServiceRequestBE.REPAYMENT_PREPAYMENT
						: hdfcDashCaseType);
		root.addProperty(Literals.SalesforceServiceRequestBE.STATUS,
				status.isEmpty() ? Literals.SalesforceServiceRequestBE.NEW : status);
		if (reqBody.has(Literals.SalesforceServiceRequestFE.HDFC_DASH_CASE_TYPE)
				&& reqBody.get(Literals.SalesforceServiceRequestFE.HDFC_DASH_CASE_TYPE).getAsString()
						.equalsIgnoreCase(Literals.SalesforceServiceRequestFE.QUERY)) {
			root.addProperty(Literals.CommonApiConstantBE.RECORDTYPEID, hdfcAllSaleforceApiConfigService
					.getHdfcAllSaleforceApiConfig().get(Literals.SalesforceServiceRequestFE.QUERYRECORDTYPEID));
		}
		if (reqBody.has(Literals.SalesforceServiceRequestFE.HDFC_DASH_CASE_TYPE)
				&& reqBody.get(Literals.SalesforceServiceRequestFE.HDFC_DASH_CASE_TYPE).getAsString()
						.equalsIgnoreCase(Literals.CommonApiConstantFE.REQUEST)) {
			root.addProperty(Literals.CommonApiConstantBE.RECORDTYPEID, hdfcAllSaleforceApiConfigService
					.getHdfcAllSaleforceApiConfig().get(Literals.SalesforceServiceRequestFE.REQUESTRECORDTYPEID));
		}
		LOGGER.debug("Service request API Request Object -->{}", root);
		/** DB insertion call - start **/
		/** Creation of the DB data json for DB insertion **/

		try {
			JsonObject dbObject = validateRequestService.generateDBDataJson(reqBody);
			dbObject.addProperty(DBConstants.Columns.REQUEST, root.toString());
			dbObject.addProperty(DBConstants.Columns.VOICE_CONSENT_FLAG, "Y");
			dbObject.addProperty(DBConstants.Columns.SMS_CONSENT_FLAG, "Y");
			dbObject.addProperty(DBConstants.Columns.WHATSAPP_CONSENT_FLAG, "Y");
			dbObject.addProperty(DBConstants.Columns.VOICE_CONSENT_DT,
					getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
			dbObject.addProperty(DBConstants.Columns.SMS_CONSENT_DT,
					getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
			dbObject.addProperty(DBConstants.Columns.WHATSAPP_CONSENT_DT,
					getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
			JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setData(dbObject).setIdentifier(formName)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("Salesforce request Object -->{}", dbRequest);
			JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("Salesforce response Object -->{}", dbRequest);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			LOGGER.debug("Salesforce operationStatus Object -->{}", dbRequest);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED, -1);
			}
			reqBody.addProperty("dbInsertId", insertStatus);
			log.info("Insert status of LMS API --> {}", insertStatus);
			/** DB insertion call - end **/

		} catch (RuntimeException | LoginException | RepositoryException e) {
			throw new ServiceException("Salesforce Service Request deserialization failed", -1);
		}
		log.info(LogMessageFormat.apiHttpRequest(root.toString()));
		return root.toString();
	}

	@Override
	public String handleAPIResponse(JsonObject reqBody, String response) throws ServiceException {
		JsonObject respObj = JsonUtility.parseAsJsonObject.apply(response).getAsJsonObject();
		respObj.addProperty(Literals.CommonApiConstantFE.REF_NO_LEN,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantBE.REF_ID)).getAsString());
		response = respObj.toString();
		try {
			String returnMessage = JsonUtility.getIfJsonPrimitive.apply(respObj.get(DBConstants.RETURN_MESSAGE))
					.getAsString();
			String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME))
					.getAsString();

			String leadId = JsonUtility.getIfJsonPrimitive.apply(respObj.get("id")).getAsString();
			String apiStatus = JsonUtility.getIfJsonPrimitive
					.apply(respObj.get(Literals.CommonApiConstantBE.API_STATUS)).getAsString();
			String errors = JsonUtility.getIfJsonPrimitive.apply(respObj.get(Literals.CommonApiConstantBE.ERRORS))
					.getAsString();

			/** Update response in DB - start **/
			JsonObject data = new JsonObject();
			data.addProperty(DBConstants.Columns.RETURN_MESSAGE, returnMessage);
			data.addProperty(DBConstants.Columns.RESPONSE, response);

			data.addProperty("RETURN_ID", leadId);
			data.addProperty(DBConstants.Columns.API_STATUS, apiStatus);
			data.addProperty(DBConstants.Columns.ERRORS, errors);
			LOGGER.debug("Update request for service request -> {}",data);
			JsonObject cond = new JsonObject();
			cond.addProperty(DBConstants.Columns.ID,
					JsonUtility.getIfJsonPrimitive.apply(reqBody.get(DBConstants.DB_INSERT_ID)).getAsString());

			JsonObject dbReqObj = DatabaseServiceModel.Builder.builder().setIdentifier(formName).setData(data)
					.setOperationType(DBConstants.OperationType.UPDATE).setCondition(cond)
					.setConditionType(DBConstants.ConditionType.AND).build();
			LOGGER.debug("Salesforce request   update request Object -->{}", dbReqObj);
			JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbReqObj);
			LOGGER.debug("Salesforce request   update response Object -->{}", jsonObject);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			LOGGER.debug("Salesforce request   update Opertation Status -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.UPDATION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.UPDATION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED, -1);
			}
			int updateStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsInt();
			if (updateStatus < 1) {
				throw new ServiceException(Literals.Response.UPDATION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED, -1);
			}
			/** Update response in DB - end **/

		} catch (RuntimeException e) {
			LOGGER.error("Salesforce Service Request API Update Record Exception --> {}", e.getMessage());
		}
		return response;
	}

	@Override
	public Map<String, String> getAPIHeader() throws ServiceException {
		try {
			Map<String, String> headerMap = new HashMap<>();
			headerMap.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
			headerMap.put(Literals.HTTPConstants.AUTHORIZATION, "Bearer  " + authAPIService.getSalesforceAuthToken());
			headerMap.put(Literals.HTTPConstants.X_API_KEY,
					hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig().get("authKey"));
			log.info(LogMessageFormat.apiHttpHeaders(headerMap));
			return headerMap;
		} catch (ServiceException | LoginException | RepositoryException e) {
			LOGGER.error("getAPIHeader Exception --> {}", e.getMessage());
			throw new ServiceException("Auth API Exception");
		}
	}

	@Override
	public String getAPIURL(JsonObject reqBody) throws ServiceException {
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("salesForceApikey")) {
			String url = this.configMap.get("salesForceApikey");
			log.info(LogMessageFormat.apiHttpURL(url));
			return url;
		}
		throw new ServiceException("API URL not found.");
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
