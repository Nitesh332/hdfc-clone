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

import com.housingdevelopmentfinancecorp.core.services.BranchLocatorDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BranchLocatorDetailModel {
	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	BranchLocatorDetailsService branchLocatorDetailsService;

	@Default(values = "")
	@Inject
	String searchpath;

	List<BranchLocatorModel> branchLocatorModels = new ArrayList<>();

	public List<BranchLocatorModel> getBranchLocatorModels() {
		return branchLocatorModels;
	}

	@PostConstruct
	public void activate() {

		logger.debug(" BranchLocatorDetailModel activate Method Start ");
		logger.debug("Request Parameter: searchpath - {}", searchpath);

		try {
			branchLocatorModels = branchLocatorDetailsService.getBranchLocatorDetailsService(searchpath,
					resourceHelper);
		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("BranchLocatorDetailModel activate Method End");
	}
}
