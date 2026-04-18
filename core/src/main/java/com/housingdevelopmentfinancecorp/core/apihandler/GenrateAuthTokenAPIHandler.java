package com.housingdevelopmentfinancecorp.core.apihandler;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;
import com.housingdevelopmentfinancecorp.core.services.HttpService;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.AUTH_API })
public class GenrateAuthTokenAPIHandler implements APIHandlerService {

	@Reference
	private HdfcConfigService hdfcConfigService;
	@Reference
	private HttpService httpService;

	private Map<String, String> configMap;
	@Reference
	LoggerServiceHelper loggerServiceHelper;

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(GenrateAuthTokenAPIHandler.class);
		if (Objects.isNull(reqBody)) {
			throw new ServiceException("Request can't be null");
		}
		reqBody.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AUTH_API);
		loggerService.debug("AuthTokenAPI executeCall " + HdfcHomeLoanConstants.API_NAME + " --> {}"+
				Literals.Handlers.AUTH_API,true);
		JsonObject responseObject = httpService.executeAPICall(reqBody);
		loggerService.debug("AuthTokenAPI executeCall responseObject--> {}"+ responseObject,true);
		if (Objects.isNull(responseObject)) {
			throw new ServiceException("Returned an empty response");
		}
		return responseObject.toString();
	}

	@Override
	public String createAPIRequest(JsonObject reqBody) {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(GenrateAuthTokenAPIHandler.class);
		JsonObject authRequestBody = new JsonObject();
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap)) {
			authRequestBody.addProperty(Literals.AuthTokenAPIConstants.API_USER_ID,
					configMap.containsKey(Literals.AuthTokenAPIConstants.ID)
							? this.configMap.get(Literals.AuthTokenAPIConstants.ID)
							: "");
			authRequestBody.addProperty(Literals.AuthTokenAPIConstants.API_KEY,
					configMap.containsKey(Literals.AuthTokenAPIConstants.USER_KEY)
							? this.configMap.get(Literals.AuthTokenAPIConstants.USER_KEY)
							: "");
			authRequestBody.addProperty(Literals.AuthTokenAPIConstants.API_SOURCE,
					configMap.containsKey(Literals.AuthTokenAPIConstants.SOURCE)
							? this.configMap.get(Literals.AuthTokenAPIConstants.SOURCE)
							: "");
		}
		loggerService.debug("AuthTokenAPI createAPIRequest authRequestBody--> {}"+ authRequestBody,true);
		return authRequestBody.toString();
	}

	@Override
	public Map<String, String> getAPIHeader() {
		Map<String, String> authHeaders = new HashMap<>();
		authHeaders.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("lmsPushLeadKey")) {
			authHeaders.put(Literals.HTTPConstants.X_API_KEY, this.configMap.get("lmsPushLeadKey"));
		}
		return authHeaders;
	}

	@Override
	public String getAPIURL(JsonObject reqBody) throws ServiceException {
		this.configMap = hdfcConfigService.getHdfcConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("authUrl")) {
			return this.configMap.get("authUrl");
		}
		throw new ServiceException("API URL not found.");
	}
}
