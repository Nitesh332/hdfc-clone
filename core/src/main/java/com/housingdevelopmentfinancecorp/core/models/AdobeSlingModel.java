package com.housingdevelopmentfinancecorp.core.models;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;

import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AdobeSlingModel {

	@OSGiService
	HdfcConfigService hdfcConfigService;

	public String apiEndPoint() {
		return hdfcConfigService.getHdfcConfig().get("apiEndPoint");
	}

	public String googleAnalytic() {
		return hdfcConfigService.getHdfcConfig().get("googleAnalytic");
	}

	public String googleTagManager() {
		return hdfcConfigService.getHdfcConfig().get("googleTagManager");
	}

	public String notifyVisitor() {
		return hdfcConfigService.getHdfcConfig().get("notifyVisitor");
	}

	public String chatBot() {
		return hdfcConfigService.getHdfcConfig().get("chatBot");
	}

	public String getAdobeTarget() {
		return hdfcConfigService.getHdfcConfig().get("adobeTarget");
	}

	public String getAdobeAnalytic() {
		return hdfcConfigService.getHdfcConfig().get("adobeAnalytic");
	}

	public String googleAnalyticsHead() {
		return hdfcConfigService.getHdfcConfig().get("googleAnalyticsHead");
	}

	public String googleAnalyticsBody() {
		return hdfcConfigService.getHdfcConfig().get("googleAnalyticsBody");
	}

	public String langAlt() {
		return hdfcConfigService.getHdfcConfig().get("langAlt");
	}
}
