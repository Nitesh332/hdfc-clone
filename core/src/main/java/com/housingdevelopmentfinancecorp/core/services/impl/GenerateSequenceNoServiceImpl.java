package com.housingdevelopmentfinancecorp.core.services.impl;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.config.AWSLambdaConfigService;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
import com.housingdevelopmentfinancecorp.core.services.GenerateSequenceNoService;
import com.housingdevelopmentfinancecorp.core.services.HttpService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@Component(service = GenerateSequenceNoService.class, immediate = true)
public class GenerateSequenceNoServiceImpl implements GenerateSequenceNoService {
    private static final Logger LOGGER = LoggerFactory.getLogger(GenerateSequenceNoServiceImpl.class);

    @Reference
    HttpService httpService;
    @Reference
    AWSLambdaConfigService awsLambdaConfigService;

    @Override
    public String generateSequenceNo(String key) throws ServiceException {
        String query = "call generateSequence('"+key+"')";
        String url =awsLambdaConfigService.amazonBankWebServicesUrl().isEmpty()?"":awsLambdaConfigService.amazonBankWebServicesUrl();
        Map<String, String> headerMap = new HashMap<>();
        headerMap.put(HdfcHomeLoanConstants.X_API_KEY, awsLambdaConfigService.amazonBankWebServicesKey().isEmpty()?"":awsLambdaConfigService.amazonBankWebServicesKey());
        JsonObject reqBody = DatabaseServiceModel.Builder.builder().setIdentifier("sequence-generator").setOperationType(String.valueOf(DBConstants.OperationType.PROCEDURE)).setQuery(query).build();
        reqBody.addProperty("requestIdentifier", "new");
        JsonObject responseObj = httpService.executeHTTPCall("POST", reqBody.toString(), url, headerMap);
        int statusCode = responseObj.get(HdfcHomeLoanConstants.STATUS_CODE).getAsInt();
        String respStr = responseObj.get(HdfcHomeLoanConstants.RESPONSE).getAsString();
        if(Arrays.asList(new Integer[] {200, 201}).contains(statusCode)) {
            JsonObject respJson = JsonUtility.parseAsJsonObject.apply(respStr).getAsJsonObject();
            String operationStatus = JsonUtility.getIfJsonPrimitive.apply(respJson.get("operationStatus")).getAsString();
            if (operationStatus.equalsIgnoreCase("FAILURE")) {
                LOGGER.error(JsonUtility.getIfJsonPrimitive.apply(respJson.get(DBConstants.ERROR_MESSAGE)).getAsString());
                throw new ServiceException("Insertion in lms API failed", -1);
            }
            String resultStr = JsonUtility.getIfJsonPrimitive.apply(respJson.get(DBConstants.RESULT)).getAsString();
            JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
            if (Objects.isNull(result) || result.size() < 1) {
                throw new ServiceException("Sequence no generation failed", -1);
            }
            JsonObject seqObj = JsonUtility.getIfJsonObject.apply(result.get(0)).getAsJsonObject();
            String seqNo = JsonUtility.getIfJsonPrimitive.apply(seqObj.get(DBConstants.Columns.UPDATED_SEQUENCE_NO)).getAsString();
            return key+seqNo;
        } else {
            throw new ServiceException(respStr, statusCode);
        }
    }
}
