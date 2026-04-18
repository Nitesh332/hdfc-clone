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
import com.housingdevelopmentfinancecorp.core.services.MilestoneSlingModelService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class MilestoneSlingModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	MilestoneSlingModelService milestoneSlingModelService;

	@Default(values = "")
	@Inject
	String searchPath;

	@Default(values = "")
	@Inject
	String ascDesc;

	List<MilestoneModel> milestoneModels = new ArrayList<>();

	public List<MilestoneModel> getTestimonialModel() {
		return milestoneModels;
	}

	@PostConstruct
	public void activate() {
		try {
			milestoneModels = milestoneSlingModelService.getMilestoneModel(searchPath, resourceHelper, ascDesc);
		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
	}

}
