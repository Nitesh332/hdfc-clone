package com.housingdevelopmentfinancecorp.core.apihandler;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;

import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import com.housingdevelopmentfinancecorp.core.servlets.APIEnpointServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.config.AWSLambdaConfigService;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;
import com.housingdevelopmentfinancecorp.core.services.HttpService;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.AWS_LAMBDA_API })
public class AWSLambdaAPIHandler implements APIHandlerService {
	private static final Logger log = LoggerFactory.getLogger(AWSLambdaAPIHandler.class);

	@Reference
	private HttpService httpService;

	@Reference
	private HdfcConfigService hdfcConfigService;

	@Reference
	private AWSLambdaConfigService awsLambdaConfigService;
	@Reference
	LoggerServiceHelper loggerServiceHelper;

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		log.info(LogMessageFormat.apiAEMRequest(reqBody.toString()));
		return httpService.executeAPICall(reqBody).toString();
	}

	@Override
	public String getAPIURL(JsonObject reqBody) {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(APIEnpointServlet.class);
		String awsUrl = awsLambdaConfigService.amazonBankWebServicesUrl().isEmpty() ? ""
				: awsLambdaConfigService.amazonBankWebServicesUrl();
		loggerService.info(LogMessageFormat.apiHttpURL(awsUrl),true);
		return awsUrl;
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) {
		String identifier = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("identifier")).getAsString();
		String operationType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("operationType")).getAsString();
		JsonArray columnNames = JsonUtility.getIfJsonArray.apply(reqBody.get("columnNames")).getAsJsonArray();
		JsonObject data = JsonUtility.getIfJsonObject.apply(reqBody.get("data")).getAsJsonObject();
		JsonObject condition = JsonUtility.getIfJsonObject.apply(reqBody.get("condition")).getAsJsonObject();
		String conditionType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("conditionType")).getAsString();
		String query = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("query")).getAsString();

		JsonObject awsReqObj = new JsonObject();
		awsReqObj.addProperty("requestIdentifier", "new");
		awsReqObj.addProperty("identifier", identifier);
		awsReqObj.addProperty("operationType", operationType);

		if (!query.isEmpty()) {
			awsReqObj.addProperty("query", query);
		}

		if (condition.size() > 0 && !conditionType.isEmpty()) {
			awsReqObj.addProperty("conditionType", conditionType);
			awsReqObj.add("condition", condition);
		}

		if (Arrays.asList(new String[] { "UPDATE", "INSERT" }).contains(operationType.toUpperCase(Locale.ROOT))) {
			awsReqObj.add("data", data);
		}

		if (operationType.equalsIgnoreCase("SELECT")) {
			awsReqObj.add("columnNames", columnNames);
		}

		JsonObject root = new JsonObject();
		root.add("requestJson", awsReqObj);
		log.info(LogMessageFormat.apiHttpRequest(awsReqObj.toString()));
		return awsReqObj.toString();
	}

	@Override
	public Map<String, String> getAPIHeader() {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(APIEnpointServlet.class);
		Map<String, String> headerMap = new HashMap<>();
		headerMap.put(HdfcHomeLoanConstants.X_API_KEY, awsLambdaConfigService.amazonBankWebServicesKey().isEmpty() ? ""
				: awsLambdaConfigService.amazonBankWebServicesKey());
		loggerService.info(LogMessageFormat.apiHttpHeaders(headerMap),true);
		return headerMap;
	}

	@Override
	public String handleAPIResponse(JsonObject reqBody, String response) throws ServiceException {
		if (Objects.isNull(response)) {
			throw new ServiceException("Returned an empty response");
		}
		JsonObject responseObject = new JsonParser().parse(response).getAsJsonObject();
		if (!responseObject.has("responseJson")) {
			return response;
		}
		JsonObject responseJson = responseObject.get("responseJson").getAsJsonObject();
		if (!responseJson.has("dbResponse")) {
			return response;
		}
		return responseJson.get("dbResponse").getAsString();
	}
}
