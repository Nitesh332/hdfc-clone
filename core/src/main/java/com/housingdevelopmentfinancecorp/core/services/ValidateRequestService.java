package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import org.apache.sling.api.resource.LoginException;

import javax.jcr.RepositoryException;
import java.util.Map;

public interface ValidateRequestService {
   boolean getValidateRequest(JsonObject jsonObject) throws ValidationException;
   Map<String, Map<String, Map<String, String>>> getAPIRequest();

    Map<String,  Map<String,String>> fetchFormsCFData() throws ServiceException;

    JsonObject generateDBDataJson(JsonObject auctionPropertyModelDbObj) throws LoginException, ValidationException, RepositoryException;
}
