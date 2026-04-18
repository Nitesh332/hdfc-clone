package com.housingdevelopmentfinancecorp.core.models;

import java.util.ArrayList;
import java.util.List;
import javax.annotation.PostConstruct;
import javax.inject.Inject;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.CityDataApiService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CityDataModel {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	CityDataApiService cityDataApiService;

	@Default(values = "")
	@Inject
	String searchPath;

	private ArrayList<CityDataApiModel> cityDataApiModels;

	public List<CityDataApiModel> getEnterAutcionCityName() {
		return cityDataApiModels;
	}

	@PostConstruct
	public void activate() {
		logger.debug("City Data Model activate Method Start :");
		logger.debug("Request Parameter: searchpath - {}", searchPath);
	}
}
