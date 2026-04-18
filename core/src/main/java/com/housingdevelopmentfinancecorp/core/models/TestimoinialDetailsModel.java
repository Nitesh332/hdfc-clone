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

import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.TestimonialDetailsService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class TestimoinialDetailsModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	TestimonialDetailsService testimonialDetailsService;

	@Default(values = "")
	@Inject
	String searchpath;
	@Default(values = "")
	@Inject
	String ascDesc;
	@Default(values = "")
	@Inject
	String uploadDate;

	List<TestimonialModel> testimonialModels = new ArrayList<>();

	public List<TestimonialModel> getTestimonialModel() {
		return testimonialModels;
	}

	@PostConstruct
	public void activate() {

		try {
			testimonialModels = testimonialDetailsService.getTestimonialDetailsService(searchpath, resourceHelper,
					ascDesc, uploadDate);
		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

	}
}
