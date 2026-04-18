package com.housingdevelopmentfinancecorp.core.factory.services;

public interface EncrypDecryptService {

    String encryptData(String data);

    String decryptData(String encodedString);

}