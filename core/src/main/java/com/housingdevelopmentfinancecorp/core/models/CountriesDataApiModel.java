package com.housingdevelopmentfinancecorp.core.models;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.RepositoryException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.services.CountriesDataApiService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CountriesDataApiModel {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	CountriesDataApiService countriesDataApiService;

	@Default(values = "")
	@Inject
	String searchPath;

	private JsonObject jsonObject;

	public JsonObject getJsonObject() {
		return jsonObject;
	}

	@PostConstruct
	public void activate() {

		logger.debug("City Data Model activate Method Start :");
		logger.debug("Request Parameter: searchpath - {}", searchPath);
		try {
			jsonObject = countriesDataApiService.getCountriesData(searchPath);
		} catch (RuntimeException | LoginException | RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
		logger.debug("City Data Model activate Method Ends:");
	}
}
