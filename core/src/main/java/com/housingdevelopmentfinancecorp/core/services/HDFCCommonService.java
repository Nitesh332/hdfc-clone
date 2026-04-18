package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;

public interface HDFCCommonService {
    JsonObject executeLambdaAPI(JsonObject dbRequest) throws ServiceException;
}
