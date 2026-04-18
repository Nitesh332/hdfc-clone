package com.housingdevelopmentfinancecorp.core.models;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.Node;

import org.apache.commons.lang.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HdfcMilestonesModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@Default(values = "")
	@Inject
	String searchPath;
	@Default(values = "")
	String milestoneDescription;
	@Default(values = "")
	String milestoneYear;
	@Default(values = "")
	String milestoneImage;
	@Default(values = "")
	String milestoneTitle;
	@Default(values = "")
	String readMoreContent;
	@Default(values = "")
	String readLessContent;
	@Default(values = "")
	String milestoneHiddenDescription;

	public String getMilestoneDescription() {
		return milestoneDescription;
	}

	public String getMilestoneYear() {
		return milestoneYear;
	}

	public String getMilestoneImage() {
		return milestoneImage;
	}

	public String getMilestoneTitle() {
		return milestoneTitle;
	}

	public String getReadMoreContent() {
		return readMoreContent;
	}

	public String getReadLessContent() {
		return readLessContent;
	}

	public String getMilestoneHiddenDescription() {
		return milestoneHiddenDescription;
	}

	@PostConstruct
	public void activate() {
		try {
			if (StringUtils.isNotBlank(searchPath)) {
				Node cfnode = resourceHelper.getResourceResolver().getResource(searchPath + "/jcr:content/data/master")
						.adaptTo(Node.class);
				milestoneDescription = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MILESTONE_DESCRIPTION);
				milestoneYear = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.MILESTONE_YEAR);
				milestoneImage = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.MILESTONE_IMAGE);
				milestoneTitle = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.MILESTONE_TITLE);
				readMoreContent = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.READ_MORE_CONTENT);
				readLessContent = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.READLESS_CONTENT);
				milestoneHiddenDescription = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MILESTONE_HIDDEN_DESCRIPTION);
			}
		} catch (RuntimeException | LoginException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
	}

}
