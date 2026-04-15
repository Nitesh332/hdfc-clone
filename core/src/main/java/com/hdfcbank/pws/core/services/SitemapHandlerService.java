package com.hdfcbank.pws.core.services;

import org.apache.sling.api.SlingHttpServletRequest;

import com.day.cq.wcm.api.Page;

public interface SitemapHandlerService {
	StringBuilder getXMLData(SlingHttpServletRequest request, String pdpNodePath, String domainName, String language);

	void getPdpPageUrls(Page pdpCurrentPage, StringBuilder xmlStringBuffer, String domainName, String pdpNodePath,
			String language);

	boolean checkLanguages(String valueToCheck);
}
