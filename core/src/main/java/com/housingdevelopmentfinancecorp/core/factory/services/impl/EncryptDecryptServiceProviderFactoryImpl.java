package com.housingdevelopmentfinancecorp.core.factory.services.impl;

import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.annotations.ReferenceCardinality;
import org.osgi.service.component.annotations.ReferencePolicy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component(service = EncrypDecryptServiceProviderFactory.class,immediate = true)
public class EncryptDecryptServiceProviderFactoryImpl implements EncrypDecryptServiceProviderFactory {
    private static final Logger LOGGER = LoggerFactory.getLogger(EncryptDecryptServiceProviderFactoryImpl.class);

    Map<String, EncrypDecryptService> encryptDecryptServiceMap  = new ConcurrentHashMap<>();

    @Override
    public EncrypDecryptService getEncryptDecryptServiceProvider(String serviceName) {
        return encryptDecryptServiceMap.get(serviceName);
    }

    @Override
    public Map<String, EncrypDecryptService> getEncryptDecryptServiceProviderMap() {
        return encryptDecryptServiceMap;
    }
    @Reference(service = EncrypDecryptService.class,bind = "bindHandler",unbind = "unBindHandler",cardinality = ReferenceCardinality.MULTIPLE,policy = ReferencePolicy.DYNAMIC)
    protected void bindHandler(final EncrypDecryptService encrypDecryptService, Map<String, ? super String> properties){
        encryptDecryptServiceMap.put(properties.get(Literals.SERVICE_NAME).toString(), encrypDecryptService);
        LOGGER.info("Encryptdecrypt service map {}", encryptDecryptServiceMap);
    }

    protected void unBindHandler( Map<String, ? super String> properties){
        encryptDecryptServiceMap.remove(properties.get(Literals.SERVICE_NAME));
    }
}