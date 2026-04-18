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
import com.housingdevelopmentfinancecorp.core.services.HdfcAllSaleforceApiConfigService;
import com.housingdevelopmentfinancecorp.core.services.HttpService;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.SALESFORCE_LMS_AUTH_API })
public class GenerateSalesforceLMSAuthTokenAPIHandler implements APIHandlerService {
	@Reference
	private HdfcAllSaleforceApiConfigService hdfcAllSaleforceApiConfigService;
	@Reference
	private HttpService httpService;

	private Map<String, String> configMap;
	@Reference
	LoggerServiceHelper loggerServiceHelper;

	@Override
	public String getAPIURL(JsonObject reqBody) throws ServiceException {
		this.configMap = hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("AllSaleforceApiAuthUrl")) {
			return this.configMap.get("AllSaleforceApiAuthUrl");
		}
		throw new ServiceException("API URL not found.");
	}

	@Override
	public Map<String, String> getAPIHeader() {
		Map<String, String> headerMap = new HashMap<>();
		headerMap.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
		this.configMap = hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig();
		if (Objects.nonNull(this.configMap) && this.configMap.containsKey("authenticationKey")) {
			headerMap.put(HdfcHomeLoanConstants.X_API_KEY, this.configMap.get("authenticationKey"));
		}
		return headerMap;
	}

	@Override
	public String executeCall(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(GenerateSalesforceLMSAuthTokenAPIHandler.class);
		if (Objects.isNull(reqBody)) {
			throw new ServiceException("Request can't be null");
		}
		reqBody.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.SALESFORCE_LMS_AUTH_API);
		JsonObject responseObject = httpService.executeAPICall(reqBody);
		loggerService.debug("SalesforceLMSAuthTokenAPI executeCall responseObject--> {}"+ responseObject,true);
		if (Objects.isNull(responseObject)) {
			throw new ServiceException("Returned an empty response");
		}
		return responseObject.toString();
	}
}
