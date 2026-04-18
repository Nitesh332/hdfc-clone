package com.housingdevelopmentfinancecorp.core.apihandler;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.TimeZone;

import com.housingdevelopmentfinancecorp.core.services.*;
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
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;

import javax.jcr.RepositoryException;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.AUCTION_PROPERTY })
public class AuctionPropertyApiHandler implements APIHandlerService {
	private static final Logger log= LoggerFactory.getLogger(AuctionPropertyApiHandler.class);
	@Reference
	private HttpService httpService;
	@Reference
	private HdfcAuctionPropertyConfigService hdfcAuctionPropertyConfigService;

	@Reference
	private GenerateSequenceNoService generateSequenceNoService;
	@Reference
	private HDFCCommonService hdfcCommonService;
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
		LoggerService loggerService = loggerServiceHelper.createLoggerService(AuctionPropertyApiHandler.class);
		LOGGER.debug("Auction Property executeCall method.");
		JsonObject responseObject = httpService.executeAPICall(reqBody);
		loggerService.debug("Auction Property Response Object -->{}"+ responseObject,true);
		if (Objects.nonNull(responseObject)) {
			return responseObject.toString();
		} else {
			LOGGER.debug("Returned an empty response exception.");
			throw new ServiceException("Returned an empty response.");
		}
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(AuctionPropertyApiHandler.class);
		String name = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.NAME))
				.getAsString();
		String emailId = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.EMAIL_ID))
				.getAsString();
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		String city = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.CITY)).getAsString();
		String propertyLocation = JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.AuctionPropertyFE.PROPERTY_LOCATION)).getAsString();
		String budget = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.BUDGET))
				.getAsString();
		String createdBy = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.CREATEDBY))
				.getAsString();
		String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME))
				.getAsString();
		String sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.AP);
		String employeeId=JsonUtility.getIfJsonPrimitive.apply(reqBody.get("employeeID")).getAsString();
		LOGGER.debug("Auction Property sequenceNo -->{}", sequenceNo);
		reqBody.addProperty(Literals.CommonApiConstantBE.REF_ID, sequenceNo);

		JsonObject root = new JsonObject();
		root.addProperty(Literals.CommonApiConstantBE.LEAD_NO, sequenceNo);
		root.addProperty(Literals.AuctionPropertyBE.CUST_NAME, name);
		root.addProperty(Literals.AuctionPropertyBE.CUST_EMAIL, emailId);
		root.addProperty(Literals.AuctionPropertyBE.CUST_MOBILE, mobileNo);
		root.addProperty(Literals.AuctionPropertyBE.CUST_PRF_CITY, city);
		root.addProperty(Literals.AuctionPropertyBE.CUST_PRF_PROP_LOCATION, propertyLocation);
		root.addProperty(Literals.AuctionPropertyBE.VOICE_CONSENT_FLAG, "Y");
		root.addProperty(Literals.AuctionPropertyBE.VOICE_CONSENT_DT,
				getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
		root.addProperty(Literals.AuctionPropertyBE.SMS_CONSENT_FLAG, "Y");
		root.addProperty(Literals.AuctionPropertyBE.SMS_CONSENT_DT,
				getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
		root.addProperty(Literals.AuctionPropertyBE.WHATSAPP_CONSENT_FLAG, "Y");
		root.addProperty(Literals.AuctionPropertyBE.WHATSAPP_CONSENT_DT,
				getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
		root.addProperty(Literals.AuctionPropertyBE.RECEIVED_DT,
				getDateStringByTimeZone("IST", "dd-MMM-yy hh:mm:ss aa"));
		root.addProperty(Literals.AuctionPropertyBE.BUDGET, budget);
		root.addProperty(Literals.AuctionPropertyBE.CREATEDBY, createdBy);
		root.addProperty("emp_id",employeeId);
		loggerService.debug("Auction Property API Request Object -->{}"+root,true);

		/** DB insertion call - start **/
		try {
			JsonObject auctionPropertyModelDbObj = reqBody.deepCopy();
			auctionPropertyModelDbObj.addProperty(DBConstants.Columns.REQUEST, root.toString());
			JsonObject dbObject = validateRequestService.generateDBDataJson(auctionPropertyModelDbObj);
			dbObject.addProperty(DBConstants.Columns.VOICE_CONSENT_FLAG, "Y");
			dbObject.addProperty(DBConstants.Columns.VOICE_CONSENT_DT,
					getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
			dbObject.addProperty(DBConstants.Columns.SMS_CONSENT_FLAG, "Y");
			dbObject.addProperty(DBConstants.Columns.SMS_CONSENT_DT,
					getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
			dbObject.addProperty(DBConstants.Columns.WHATSAPP_CONSENT_FLAG, "Y");
			dbObject.addProperty(DBConstants.Columns.WHATSAPP_CONSENT_DT,
					getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
			dbObject.addProperty(DBConstants.Columns.RECEIVED_DT,
					getDateStringByTimeZone("IST", "dd-MMM-yy hh:mm:ss aa"));


			JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setData(dbObject).setIdentifier(formName)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			log.debug("Auction Property dbRequest Object -->{}", dbRequest);
			JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbRequest);
			log.debug("Auction Property Response Object -->{}", jsonObject);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			log.debug("Auction Property Opertation Status -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_AUCTION_PROPERTY_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_AUCTION_PROPERTY_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_AUCTION_PROPERTY_API_FAILED, -1);
			}
			reqBody.addProperty("dbInsertId", insertStatus);
			log.info("Insert status of LMS API --> {}", insertStatus);
			/** DB insertion call - end **/
		}catch (LoginException | RepositoryException e) {
			log.error("Auction Property deserialization failed {}", e.getMessage());
			throw new ServiceException("Auction Property deserialization failed", -1);
		}

		loggerService.info(LogMessageFormat.apiHttpRequest(root.toString()),true);
		return root.toString();
	}

	@Override
	public String handleAPIResponse(JsonObject reqBody, String response) throws ServiceException {
		JsonObject respObj = JsonUtility.parseAsJsonObject.apply(response).getAsJsonObject();
		respObj.addProperty(Literals.CommonApiConstantFE.REF_NO_LEN,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantBE.REF_ID)).getAsString());
		try {
			String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME))
					.getAsString();
			String statusCode = JsonUtility.getIfJsonPrimitive
					.apply(respObj.get(Literals.AuctionPropertyBE.STATUS_CODE)).getAsString();
			String statusDesp = JsonUtility.getIfJsonPrimitive
					.apply(respObj.get(Literals.AuctionPropertyBE.STATUS_DESCRIPTION)).getAsString();

			/** Update response in DB - start **/
			JsonObject data = new JsonObject();
			data.addProperty(DBConstants.Columns.RESPONSE, response);
			data.addProperty(DBConstants.Columns.STATUS_CODE, statusCode);
			data.addProperty(DBConstants.Columns.STATUS_DESCRIPTION, statusDesp);
			log.debug("Update request for auction property -> {}",data);
			JsonObject cond = new JsonObject();
			cond.addProperty(DBConstants.Columns.ID,
					JsonUtility.getIfJsonPrimitive.apply(reqBody.get(DBConstants.DB_INSERT_ID)).getAsString());
			JsonObject dbReqObj = DatabaseServiceModel.Builder.builder().setIdentifier(formName).setData(data)
					.setOperationType(DBConstants.OperationType.UPDATE).setCondition(cond)
					.setConditionType(DBConstants.ConditionType.AND).build();
			log.debug("Auction Property update request Object -->{}", dbReqObj);
			JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbReqObj);
			log.debug("Auction Property update Response Object -->{}", jsonObject);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			log.debug("Auction Property update Opertation Status -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.UPDATION_IN_AUCTION_PROPERTY_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.UPDATION_IN_AUCTION_PROPERTY_API_FAILED, -1);
			}
			int updateStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsInt();
			if (updateStatus < 1) {
				throw new ServiceException(Literals.Response.UPDATION_IN_AUCTION_PROPERTY_API_FAILED, -1);
			}
			/** Update response in DB - end **/

		} catch (RuntimeException e) {
			log.error("Auction Property API Update Record Exception --> {}", e.getMessage());
		}
		return respObj.toString();
	}

	@Override
	public Map<String, String> getAPIHeader() {
		Map<String, String> headerMap = new HashMap<>();
		headerMap.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
		headerMap.put(Literals.HTTPConstants.X_API_KEY,
				hdfcAuctionPropertyConfigService.getHdfcAuctionPropertyConfig().get("auctionPropertyKey"));
		return headerMap;
	}

	@Override
	public String getAPIURL(JsonObject reqBody) throws ServiceException {

		Map<String, String> configMap = hdfcAuctionPropertyConfigService.getHdfcAuctionPropertyConfig();
		if (Objects.nonNull(configMap) && configMap.containsKey("auctionPropertyUrl")) {
			String url = hdfcAuctionPropertyConfigService.getHdfcAuctionPropertyConfig().get("auctionPropertyUrl");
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