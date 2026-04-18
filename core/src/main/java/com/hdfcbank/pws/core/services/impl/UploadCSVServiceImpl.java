package com.hdfcbank.pws.core.services.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.UploadCSVService;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component(service = UploadCSVService.class, immediate = true)
public class UploadCSVServiceImpl implements UploadCSVService {

    private static final String CSV_ALL_DATA = "/content/dam/test";
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    private ResourceHelper resourceHelper;

    @Override
    public Map<String, String> uploadCsvRecord(String fileName, String rootPath) {
        Map<String, String> uploadCsvData = new HashMap<>();
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            Node newNode = session.getNode(CSV_ALL_DATA);

            if (!newNode.hasProperty(fileName)) {
                newNode.setProperty(fileName, rootPath);
            } else {
                rootPath = newNode.getProperty(fileName).getString();
                uploadCsvData.put(fileName, rootPath);
            }
            session.save();
        } catch (RepositoryException e) {
            log.error("Error uploading CSV data-", e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return uploadCsvData;
    }

    @Override
    public String uploadDataInNode(CSVReader reader, String fileName, String rootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        if (fileName.isEmpty()) {
            return "File Name is Empty";
        }
        if (rootPath.isEmpty()) {
            return "Root path is Empty";
        }
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            List<String[]> rows = reader.readAll();
            if (rows.isEmpty()) {
                return "CSV file is empty";
            }
            if (session == null) {
                return "Failed to adapt ResourceResolver to Session";
            }
            Node rootNode = session.getNode(rootPath);

            if (rootNode.hasNode(fileName)) {
                Node existingNode = rootNode.getNode(fileName);
                existingNode.remove();
                session.save();
            }

            Node templatePageNode = rootNode.addNode(fileName);
            String[] nodeKey = rows.get(0);
            for (int i = 1; i < rows.size(); i++) {
                Node newNode = templatePageNode.addNode("item" + i, JcrConstants.NT_UNSTRUCTURED);
                String[] nodeProperty = rows.get(i);
                for (int j = 0; j < nodeProperty.length - 1; j++) {
                    String value = nodeProperty[j];
                    String key = nodeKey[j];
                    newNode.setProperty(key, value);
                }
            }
            session.save();
        } catch (IOException | CsvException | RepositoryException e) {
            log.error("Error uploading CSV data,", e);
            return "Error uploading CSV data";
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return "Item data has been stored";
    }


    @Override
    public JsonObject getNodeProperties() {
        ResourceResolver resourceResolver = null;
        JsonObject properties = new JsonObject();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            Resource nodeResource = resourceResolver.getResource(CSV_ALL_DATA);

            if (nodeResource != null) {
                ValueMap valueMap = nodeResource.getValueMap();
                for (Map.Entry<String, Object> entry : valueMap.entrySet()) {
                    properties.addProperty(entry.getKey(), (String) entry.getValue());
                    properties.remove(JcrConstants.JCR_PRIMARYTYPE);
                }
            }
        } catch (RuntimeException e) {
            log.error("Error uploading CSV data - ", e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }

        return properties;
    }
}
