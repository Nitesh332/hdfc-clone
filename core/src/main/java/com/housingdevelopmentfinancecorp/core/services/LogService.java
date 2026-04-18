package com.housingdevelopmentfinancecorp.core.services;

public interface LogService {
     String checkMaxLength(String message, boolean encryptionFlag, String secretKey);
}
