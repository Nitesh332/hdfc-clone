package com.hdfcbank.pws.core.services;

import com.google.gson.JsonArray;
import com.opencsv.CSVReader;

public interface CreateContentFragmentService {
	JsonArray storeCSVDataContentFragment(CSVReader csvReader, String rootPath, String modelContentFragmentPath,
										  String propertyName, Boolean requestVariations);
}
