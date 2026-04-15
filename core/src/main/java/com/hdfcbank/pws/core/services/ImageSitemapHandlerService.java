package com.hdfcbank.pws.core.services;

public interface ImageSitemapHandlerService {
	StringBuilder getPDFSiteMapDetail(String domainName, String excludePath);

	StringBuilder getImageSiteMapDetailsSearch(String type, String excludePath);

}
