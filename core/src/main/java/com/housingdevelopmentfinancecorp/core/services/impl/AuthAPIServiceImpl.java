package com.housingdevelopmentfinancecorp.core.services.impl;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.services.AuthAPIService;
import org.apache.sling.api.resource.LoginException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.RepositoryException;

@Component(service = AuthAPIService.class,immediate = true)
public class AuthAPIServiceImpl implements AuthAPIService{
    @Reference
    APIHandlerServiceFactory apiHandlerServiceFactory;

    @Override
    public String getAuthToken() throws ServiceException, LoginException, RepositoryException {
        APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(Literals.Handlers.AUTH_API);
        JsonObject responseObj = new JsonParser().parse(apiHandlerService.executeCall(new JsonObject())).getAsJsonObject();
        JsonObject response= responseObj.get(Literals.HTTPConstants.RESPONSE_JSON).getAsJsonObject();

        if(response.get("return_code").getAsInt()==0 && response.get("return_message").getAsString().equalsIgnoreCase("Success")){
            return response.get(HdfcHomeLoanConstants.ACCESS_TOKEN).getAsString();
        }else {
            throw new ServiceException(Literals.Response.AUTHORIZATION_TOKEN_API_FAILED, -1);
        }
    }
    @Override
    public String getSalesforceAuthToken() throws ServiceException, LoginException, RepositoryException {
        APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(Literals.Handlers.SALESFORCE_AUTH_API);
        JsonObject responseObj = new JsonParser().parse(apiHandlerService.executeCall(new JsonObject())).getAsJsonObject();
        JsonObject response= responseObj.get(Literals.HTTPConstants.RESPONSE_JSON).getAsJsonObject();

        if(response.has(HdfcHomeLoanConstants.ACCESS_TOKEN)){
            return response.get(HdfcHomeLoanConstants.ACCESS_TOKEN).getAsString();
        }else {
            throw new ServiceException(Literals.Response.AUTHORIZATION_TOKEN_API_FAILED, -1);
        }
    }

    @Override
    public String getSalesforceLMSAuthToken() throws ServiceException, LoginException, RepositoryException {
        APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(Literals.Handlers.SALESFORCE_LMS_AUTH_API);
        JsonObject responseObj = new JsonParser().parse(apiHandlerService.executeCall(new JsonObject())).getAsJsonObject();
        JsonObject response= responseObj.get(Literals.HTTPConstants.RESPONSE_JSON).getAsJsonObject();

        if(response.has(HdfcHomeLoanConstants.ACCESS_TOKEN)){
            return response.get(HdfcHomeLoanConstants.ACCESS_TOKEN).getAsString();
        }else {
            throw new ServiceException(Literals.Response.AUTHORIZATION_TOKEN_API_FAILED, -1);
        }
    }
}
