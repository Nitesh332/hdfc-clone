package com.hdfcbank.pws.core.services;

import java.util.Map;

import org.apache.sling.api.resource.Resource;

public interface HeaderMenuDetailsService {
	Map<String, Object> getAdaptedFragment(Resource resource, Map<String, Object> stringObjectMap);

	Map<String, Object> getContentFragmentData(String cfRootPath, String cashPage);

	Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map);

	Map<String, Object> getFooterCFData(String rootPath, String path);

	Map<String, Object> getHeaderCFData(String rootPath, String pagePath);
}
