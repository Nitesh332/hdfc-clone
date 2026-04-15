package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

import com.google.gson.JsonObject;

public interface DynamicFAQService {
	Map<String, Object> getLanguageCFData(String rootPath, String path);

	List<Map<String, Object>> getContentFragmentData(String cfRootPath);

	JsonObject getCFData(String cfRootPath);

	List<Map<String, Object>> getCFDynamicFAQData(String cfRootPath);

	JsonObject getDynamicFAQData(String cfRootPath);

	List<Map<String, Object>> getFAQCategoryDataModel(String rootPath);

	JsonObject getFaqCategoryData(String rootPath);
}
