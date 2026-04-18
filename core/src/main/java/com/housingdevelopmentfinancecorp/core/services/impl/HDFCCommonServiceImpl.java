package com.housingdevelopmentfinancecorp.core.services.impl;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.services.HDFCCommonService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(service = HDFCCommonService.class, immediate = true)
public class HDFCCommonServiceImpl implements HDFCCommonService {
    private static final Logger log = LoggerFactory.getLogger(HDFCCommonServiceImpl.class);
    @Reference
    APIHandlerServiceFactory apiHandlerServiceFactory;

    @Override
    public JsonObject executeLambdaAPI(JsonObject dbRequest) throws ServiceException {
        dbRequest.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
        log.debug("dbRequest Object -->{}", dbRequest);
        APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(Literals.Handlers.AWS_LAMBDA_API);
        String dbResp = apiHandlerService.executeCall(dbRequest);
        log.debug("dbResponse Object -->{}", dbResp);
        JsonObject dbReqObj = JsonUtility.parseAsJsonObject.apply(dbResp).getAsJsonObject();
        JsonObject dbResponseObj = JsonUtility.getIfJsonObject.apply(dbReqObj.get("responseJson")).getAsJsonObject();
        log.debug("AWS Lambda Response Object -->{}", dbResp);
        return dbResponseObj;
    }

}

