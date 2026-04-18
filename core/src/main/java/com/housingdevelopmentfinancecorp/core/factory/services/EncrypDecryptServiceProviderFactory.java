package com.housingdevelopmentfinancecorp.core.factory.services;

import java.util.Map;

public interface EncrypDecryptServiceProviderFactory {
    EncrypDecryptService getEncryptDecryptServiceProvider(String serviceName);

    Map<String, EncrypDecryptService> getEncryptDecryptServiceProviderMap();
}
