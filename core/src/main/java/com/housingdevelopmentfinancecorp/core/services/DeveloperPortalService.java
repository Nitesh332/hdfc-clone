package com.housingdevelopmentfinancecorp.core.services;

import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;

public interface DeveloperPortalService {

    String executeAPICall(String request) throws ServiceException;
}
