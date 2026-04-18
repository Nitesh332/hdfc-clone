package com.housingdevelopmentfinancecorp.core.factory.services.impl;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.annotations.ReferenceCardinality;
import org.osgi.service.component.annotations.ReferencePolicy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component(service = APIHandlerServiceFactory.class,immediate = true)
public class APIHandlerServiceFactoryImpl implements APIHandlerServiceFactory {
    private static final Logger LOGGER = LoggerFactory.getLogger(APIHandlerServiceFactoryImpl.class);

    Map<String,APIHandlerService> apiServiceMap  = new ConcurrentHashMap<>();

    @Override
    public APIHandlerService getAPIHandlerServiceProvider(String apiName) {
        return apiServiceMap.get(apiName);
    }

    @Override
    public Map<String, APIHandlerService> getAPIHandlerServiceProviderMap() {
        return this.apiServiceMap;
    }

    @Reference(service = APIHandlerService.class,bind = "bindHandler",unbind = "unBindHandler",cardinality = ReferenceCardinality.MULTIPLE,policy = ReferencePolicy.DYNAMIC)
    protected void bindHandler(final APIHandlerService apiService, Map<String, ? super String> properties){
        apiServiceMap.put(properties.get(HdfcHomeLoanConstants.API_NAME).toString(), apiService);
        LOGGER.info("APIHandler service map {}", apiService);
    }

    protected void unBindHandler( Map<String, ? super String> properties){
        apiServiceMap.remove(properties.get(HdfcHomeLoanConstants.API_NAME));
    }
}