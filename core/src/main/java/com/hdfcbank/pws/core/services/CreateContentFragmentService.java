package com.hdfcbank.pws.core.services;

import com.opencsv.CSVReader;

import java.util.List;

public interface CreateContentFragmentService {
    String storeCSVDataContentFragment(CSVReader csvReader, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations);


    String storeCSVDataContent(String[] values, String[] keyValue, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations);
}
