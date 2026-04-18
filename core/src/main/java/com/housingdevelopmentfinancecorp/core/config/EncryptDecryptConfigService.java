package com.housingdevelopmentfinancecorp.core.config;

public interface EncryptDecryptConfigService {

    boolean isEnableEncDecrypt();

    String getEncDecryptProvider();

    String getSecretKey();
    String getCipherInstance();
}
