package com.hdfcbank.pws.core.config;

import com.google.gson.JsonArray;

public interface MoxVedaConfig {
	String getAPIURL();

	String getAuthHeaderValue();

	String getAuthHeaderKey();

	String getHdfcPWSDomainURL();

	String getMoxVedaDomainURL();

	String getAPIMethod();

	JsonArray getLanguages();

	boolean isEnabledEvent();

	public String getHomePagePath();

	String getCount();

	String getSiteRootPath();

	String apiPath();

	String getSet();

	boolean getEnabledProcessNinePath();

	String getDelay();

	String getProcessNineAPIURL();

	String getProcessNineAuthenticationHeaderKey();

	String getProcessNineAuthenticationHeaderValue();
}
