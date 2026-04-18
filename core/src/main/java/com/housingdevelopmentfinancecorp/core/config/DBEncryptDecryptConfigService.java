package com.housingdevelopmentfinancecorp.core.config;

public interface DBEncryptDecryptConfigService {

    boolean isEnableEncDecrypt();

    String getEncDecryptProvider();

    String getSecretKey();

    String getCipherInstance();
}
