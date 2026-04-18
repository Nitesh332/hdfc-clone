package com.housingdevelopmentfinancecorp.core.config;

public interface DeveloperPortalConfigService {
    String getApiEndpoint();

    String getApiScope();

    String getApiTransactionID();

    String getApiKey();

    String getApiCookie();

    String getPrivateKey();

    String getCertificateAlias();

    String getUserName();

    boolean isEnableEncryptDecrypt();
}
