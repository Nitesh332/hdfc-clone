package com.housingdevelopmentfinancecorp.core.apihandler;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;
import com.housingdevelopmentfinancecorp.core.services.HttpService;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.SEND_SMS_API })
public class SendSmsAPIHandler implements APIHandlerService {
	@Reference
	private HttpService httpService;

	@Reference
	private HdfcConfigService hdfcConfigService;
	@Reference
	LoggerServiceHelper loggerServiceHelper;

	private Map<String, String> configMap;

	@Override
	public boolean validateRequest(JsonObject reqBody) throws ValidationException {
		return true;
	}

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		LOGGER.debug("SendSmsAPIHandler executeCall");
		JsonObject responseObject = httpService.executeAPICall(reqBody);
		LOGGER.debug("SendSmsAPIHandler executeCall responseObject -->{}", responseObject);
		if (Objects.nonNull(responseObject)) {
			return responseObject.toString();
		}
		throw new ServiceException("Returned an empty response");
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) {
		JsonObject root = new JsonObject();
		root.addProperty(Literals.OTPServiceConstants.MOBILENUMBER,
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO)).getAsString());
		root.addProperty(Literals.OTPServiceConstants.MESSAGE,
				"Thank you for contacting HDFC Ltd. Your one time password is " + JsonUtility.getIfJsonPrimitive
						.apply(reqBody.get(Literals.OTPServiceConstants.OTP)).getAsString()
						+ " Do not share this password for security reasons.");
		root.addProperty(Literals.AuctionPropertyFE.REQUEST_NUMBER, JsonUtility.getIfJsonPrimitive
				.apply(reqBody.get(Literals.AuctionPropertyFE.REQUEST_NUMBER)).getAsString());
		LOGGER.debug("SendSmsAPIHandler createAPIRequest request -->{}", root);
		return root.toString();
	}

	@Override
	public Map<String, String> getAPIHeader() {
		Map<String, String> headerMap = new HashMap<>();
		headerMap.put("sProcessName", "Call Process");
		headerMap.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap)) {
			if (this.configMap.containsKey("smsKey"))
				headerMap.put(Literals.HTTPConstants.X_API_KEY, this.configMap.get("smsKey"));
			if (this.configMap.containsKey("smsCookie"))
				headerMap.put("Cookie", hdfcConfigService.getHdfcConfig().get("smsCookie"));
		}
		LOGGER.debug("SendSmsAPIHandler getAPIHeader headerMap -->{}", headerMap);
		return headerMap;
	}

	@Override
	public String getAPIURL(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendSmsAPIHandler.class);
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("smsUrl")) {
			String apiURL = this.configMap.get("smsUrl");
			loggerService.debug("SendSmsAPIHandler getAPIURL apiURL -->{}"+ apiURL,true);
			return apiURL;
		}
		throw new ServiceException("API URL not found.");
	}

	@Override
	public String handleAPIResponse(JsonObject reqBody, String response) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendSmsAPIHandler.class);
		if (response.isEmpty()) {
			throw new ServiceException("Returned an empty response");
		}
		JsonElement element = new JsonParser().parse(response);
		if (Objects.isNull(element)) {
			throw new ServiceException("Response parse error.");
		}
		JsonObject responseJson = new JsonParser().parse(element.getAsString()).getAsJsonObject();
		loggerService.debug("SendSmsAPIHandler handleAPIResponse response -->{}"+ responseJson,true);
		if (!responseJson.has(Literals.OTPServiceConstants.OBJECT)
				&& responseJson.get(Literals.OTPServiceConstants.OBJECT).getAsJsonArray().size() <= 0) {
			throw new ServiceException(Literals.OTPServiceConstants.OBJECT + " key not found.");
		}
		JsonObject resObj = responseJson.get(Literals.OTPServiceConstants.OBJECT).getAsJsonArray().get(0)
				.getAsJsonObject();
		loggerService.debug("SendSmsAPIHandler handleAPIResponse OBJECT -->{}"+ resObj,true);
		if (!resObj.has(Literals.OTPServiceConstants.RETURN_MESSAGE)
				&& resObj.get(Literals.OTPServiceConstants.RETURN_MESSAGE).getAsJsonArray().size() <= 0) {
			throw new ServiceException(Literals.OTPServiceConstants.RETURN_MESSAGE + " key not found.");
		}
		JsonObject returnMsgObj = resObj.get(Literals.OTPServiceConstants.RETURN_MESSAGE).getAsJsonArray().get(0)
				.getAsJsonObject();
		loggerService.debug("SendSmsAPIHandler handleAPIResponse RETURN_MESSAGE -->{}"+returnMsgObj,true);
		JsonObject responseObj = new JsonObject();
		responseObj.addProperty("sendOtpStatus",
				JsonUtility.getIfJsonPrimitive.apply(returnMsgObj.get("StatusCode")).getAsString());
		responseObj.addProperty("Message",
				JsonUtility.getIfJsonPrimitive.apply(returnMsgObj.get("Message")).getAsString());
		responseObj.addProperty("otpRefId",
				JsonUtility.getIfJsonPrimitive.apply(returnMsgObj.get("refno")).getAsString());
		responseObj.addProperty("referenceId",
				JsonUtility.getIfJsonPrimitive.apply(reqBody.get("referenceId")).getAsString());
		loggerService.debug("SendSmsAPIHandler handleAPIResponse response -->{}"+ responseObj,true);
		return responseObj.toString();
	}
}
