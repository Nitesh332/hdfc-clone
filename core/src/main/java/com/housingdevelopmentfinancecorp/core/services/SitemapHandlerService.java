package com.housingdevelopmentfinancecorp.core.services;

import org.apache.sling.api.SlingHttpServletRequest;

import com.day.cq.wcm.api.Page;

public interface SitemapHandlerService {
	StringBuilder getXMLData(SlingHttpServletRequest request, String pdpNodePath, String domainName);

	void getPdpPageUrls(Page pdpCurrentPage, StringBuilder xmlStringBuffer, String domainName, String pdpNodePath,
			String language);
}
