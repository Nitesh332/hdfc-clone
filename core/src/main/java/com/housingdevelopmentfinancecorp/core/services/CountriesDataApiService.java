package com.housingdevelopmentfinancecorp.core.services;

import javax.jcr.RepositoryException;

import org.apache.sling.api.resource.LoginException;

import com.google.gson.JsonObject;


public interface CountriesDataApiService {

    JsonObject getCountriesData(String searchPath) throws LoginException, RepositoryException;
}
