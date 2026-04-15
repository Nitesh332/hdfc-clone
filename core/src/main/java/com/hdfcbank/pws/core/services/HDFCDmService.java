package com.hdfcbank.pws.core.services;

import org.apache.sling.api.SlingHttpServletRequest;

public interface HDFCDmService {

	String getURL(SlingHttpServletRequest req, String imageURL, boolean isWCMDisabled, String imageFormat,String deviceType);

	String getImageFormatURL(String imageURL, boolean isWCMDisabled, String imageFormat);
}