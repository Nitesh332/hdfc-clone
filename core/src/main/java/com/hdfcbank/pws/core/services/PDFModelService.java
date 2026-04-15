package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

import com.google.gson.JsonObject;

public interface PDFModelService {
	Map<String, Object> getLanguageCFData(String rootPath, String path);

	List<Map<String, Object>> getContentFragmentData(String cfRootPath);

	List<String> foldersDate(String rootPath);

	JsonObject getCFData(String cfRootPath);

	Map<String, Object> getCFInvestorData(String cfRootPath);
}
