package com.hdfcbank.pws.core.services;

import java.util.Map;

import com.google.gson.JsonObject;
import com.opencsv.CSVReader;

public interface UploadCSVService {
	Map<String, String> uploadCsvRecord(String fileName, String rootPath);

	String uploadDataInNode(CSVReader reader, String fileName, String rootPath);

	JsonObject getNodeProperties();
}
