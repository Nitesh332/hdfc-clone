package com.hdfcbank.pws.core.services;

import com.day.cq.wcm.api.Page;
import org.apache.sling.api.SlingHttpServletRequest;

public interface SitemapHandlerService {
	StringBuilder getXMLData(SlingHttpServletRequest request, String pdpNodePath, String domainName);

	void getPdpPageUrls(Page pdpCurrentPage, StringBuilder xmlStringBuffer, String domainName, String pdpNodePath,
			String language);
}
