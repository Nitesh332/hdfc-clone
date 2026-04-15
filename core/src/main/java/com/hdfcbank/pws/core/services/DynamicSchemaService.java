package com.hdfcbank.pws.core.services;

import org.apache.sling.api.SlingHttpServletRequest;

public interface DynamicSchemaService {
	String getSiteNavigationData(String rootPath, SlingHttpServletRequest request);

	String getLoanSchemaData(String rootPath, SlingHttpServletRequest request);

	String getBankAccountSchemaData();

	String getFinancialProductSchemaData(String rootPath, SlingHttpServletRequest request);

	String getWebPageschemaData(String rootPath, SlingHttpServletRequest request);
}
