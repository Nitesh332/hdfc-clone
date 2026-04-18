package com.housingdevelopmentfinancecorp.core.models;

import java.util.ArrayList;
import java.util.List;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.RepositoryException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ManagementTeamService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ManagementTeamSlingModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ManagementTeamService managementTeamService;

	@Default(values = "")
	@Inject
	String searchPath;
	@Default(values = "")
	@Inject
	String ascDesc;

	List<ManagementTeamModel> managementTeamModelsData = new ArrayList<>();

	public List<ManagementTeamModel> getManagementTeamModelsData() {
		return managementTeamModelsData;
	}

	@PostConstruct
	public void activate() {
		try {
			managementTeamModelsData = managementTeamService.getDataManagementTeamModel(searchPath, ascDesc);
		} catch (RuntimeException | RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
	}

}
