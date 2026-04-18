package com.hdfcbank.pws.core.services;
import com.google.gson.JsonObject;
import com.opencsv.CSVReader;
import java.util.Map;
public interface UploadCSVService {
    Map<String,String> uploadCsvRecord(String fileName,String rootPath);

    String uploadDataInNode(CSVReader reader,String fileName,String rootPath);

    JsonObject getNodeProperties();
}
