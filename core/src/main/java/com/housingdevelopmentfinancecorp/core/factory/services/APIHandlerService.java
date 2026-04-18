package com.housingdevelopmentfinancecorp.core.factory.services;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import org.apache.sling.api.servlets.HttpConstants;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;

public interface APIHandlerService {
	Logger LOGGER = LoggerFactory.getLogger(APIHandlerService.class);

	default boolean validateRequest(JsonObject reqBody) throws ServiceException {
		LOGGER.debug("execute default validateRequest method");
		return true;
	}

	default String executeCall(JsonObject reqBody) throws ServiceException {
		LOGGER.debug("execute default executeCall method");
		return new JsonObject().toString();
	}

	default String createAPIRequest(JsonObject reqBody) throws ServiceException {
		LOGGER.debug("execute default createAPIRequest method");
		return Literals.EMPTY_STRING;
	}

	default String getAPIURL(JsonObject reqBody) throws ServiceException {
		LOGGER.debug("execute default getAPIURL method");
		return Literals.EMPTY_STRING;
	}

	default String handleAPIResponse(JsonObject reqBody, String response) throws ServiceException {
		LOGGER.debug("execute default handleAPIResponse method");
		return response;
	}

	default Map<String, String> getAPIHeader()
			throws IOException, ServiceException {
		LOGGER.debug("execute default getAPIHeader method");
		return new HashMap<>();
	}

	default String getHttpMethod() {
		LOGGER.debug("execute default getHttpMethod method");
		return HttpConstants.METHOD_POST;
	}
}
