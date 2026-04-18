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

import com.housingdevelopmentfinancecorp.core.services.AwardsAccoladesService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AwardAccoladesYearDetailsModel {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	AwardsAccoladesService awardsAccoladesService;

	@Default(values = "")
	@Inject
	String searchPath;

	@Default(values = "")
	@Inject
	String ascDesc;

	List<AwardAccoladesModel> awardAccoladeYearDetails = new ArrayList<>();

	public List<AwardAccoladesModel> getAwardAccoladeDetails() {
		return awardAccoladeYearDetails;
	}

	@PostConstruct
	public void activate() {

		logger.debug("Award Accolades Year Details Model activate method starts :");
		logger.debug("Request Parameter: searchpath - {}", searchPath);
		logger.debug("Request Parameter: asc_desc - {}", ascDesc);

		try {
			awardAccoladeYearDetails = awardsAccoladesService.getAwardAccoladesYearDetail(searchPath,
					resourceHelper, ascDesc);
		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("Award Accolades Year Details Model activate method ends :");
	}
}
