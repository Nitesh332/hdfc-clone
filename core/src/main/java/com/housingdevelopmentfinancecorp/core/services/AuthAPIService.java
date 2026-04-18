package com.housingdevelopmentfinancecorp.core.services;

import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import org.apache.sling.api.resource.LoginException;

import javax.jcr.RepositoryException;

public interface AuthAPIService {
    String getAuthToken() throws ServiceException, LoginException, RepositoryException;

    String getSalesforceAuthToken() throws ServiceException, LoginException, RepositoryException;

    String getSalesforceLMSAuthToken() throws ServiceException, LoginException, RepositoryException;
}
