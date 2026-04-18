package com.housingdevelopmentfinancecorp.core.factory.services;

import java.util.Map;

public interface APIHandlerServiceFactory {
    APIHandlerService getAPIHandlerServiceProvider(String apiName);
    Map<String,APIHandlerService> getAPIHandlerServiceProviderMap();
}
