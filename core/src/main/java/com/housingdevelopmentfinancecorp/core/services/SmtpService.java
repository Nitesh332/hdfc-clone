package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonObject;
import org.apache.sling.api.resource.LoginException;

import javax.jcr.RepositoryException;

public interface SmtpService {
    String getFinalMessageForApplyNow(JsonObject templateDetailsJson, String handlerName) throws LoginException, RepositoryException;

    String getFinalMessage(JsonObject templateDetailsJson, String handlerName) throws LoginException, RepositoryException;
    
    void emptyTemplateMap();
}
