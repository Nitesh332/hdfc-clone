package com.housingdevelopmentfinancecorp.core.services;


import com.opencsv.CSVReader;

public interface CreateContentFragmentService {
    String storeCSVDataContentFragment(CSVReader csvReader, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations);
}
