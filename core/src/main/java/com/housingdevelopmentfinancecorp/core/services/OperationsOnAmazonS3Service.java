package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonObject;

public interface OperationsOnAmazonS3Service {
    JsonObject storePdfInS3Bucket(String fileName, String base64Data, String fromName, int refNumber);
}
