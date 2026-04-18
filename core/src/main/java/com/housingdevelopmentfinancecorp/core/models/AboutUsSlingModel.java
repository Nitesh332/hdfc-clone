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
public class AboutUsSlingModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@Default(values = "")
	@Inject
	String searchpath;
	@Default(values = "")
	String city;
	@Default(values = "")
	String ctaLink;
	@Default(values = "")
	String ctaText;
	@Default(values = "")
	String fax;
	@Default(values = "")
	String managementTeamMemberDescription;
	@Default(values = "")
	String managementTeamMemberDesignation;
	@Default(values = "")
	String managementTeamMemberImage;
	@Default(values = "")
	String mangementTeamMemberName;
	@Default(values = "")
	String telephoneNumber;
	@Default(values = "")
	String uploadDate;
	@Default(values = "")
	String managementTeamMemberDepartment;

	public String getCity() {
		return city;
	}

	public String getCtaLink() {
		return ctaLink;
	}

	public String getCtaText() {
		return ctaText;
	}

	public String getFax() {
		return fax;
	}

	public String getManagementTeamMemberDescription() {
		return managementTeamMemberDescription;
	}

	public String getManagementTeamMemberDesignation() {
		return managementTeamMemberDesignation;
	}

	public String getManagementTeamMemberImage() {
		return managementTeamMemberImage;
	}

	public String getMangementTeamMemberName() {
		return mangementTeamMemberName;
	}

	public String getTelephoneNumber() {
		return telephoneNumber;
	}

	public String getUploadDate() {
		return uploadDate;
	}

	public String getManagementTeamMemberDepartment() {
		return managementTeamMemberDepartment;
	}

	@PostConstruct
	public void activate() {
		try {

			if (StringUtils.isNotBlank(searchpath)) {
				Node cfnode = resourceHelper.getResourceResolver().getResource(searchpath + "/jcr:content/data/master")
						.adaptTo(Node.class);
				city = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.CITY);
				ctaText = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.CTA_TEXT);
				ctaLink = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.CTA_LINK);
				fax = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.FAX);
				managementTeamMemberDescription = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMBER_DESCRIPTION);
				managementTeamMemberDesignation = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MANAGEMENT_TEAM_MENBER_DESIGNATION);
				managementTeamMemberImage = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMBER_IMAGE);
				mangementTeamMemberName = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMNBER_NAME);
				telephoneNumber = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.TELEPHONE_NUMBER);
				managementTeamMemberDepartment = CheckPropertyUtils.getDataValue(cfnode,
						HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMBER_DEPARTMENT);
				uploadDate = CheckPropertyUtils.getDataValue(cfnode, HdfcHomeLoanConstants.UPLOAD_DATE);
			}
		} catch (RuntimeException | LoginException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
	}

}
