package com.housingdevelopmentfinancecorp.core.services;

import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;

public interface GenerateSequenceNoService {
    String generateSequenceNo(String key) throws ServiceException;
}
