package com.hdfcbank.pws.core.service.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.UploadCSVServiceImpl;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.wrappers.ValueMapDecorator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.Node;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import java.io.IOException;
import java.io.StringReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;


@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class UploadCSVServiceImplTest {
    public static String VALUE_2="value2";
    public static String VALUE_1="value1";
    public static String CONTENT_DAM_TEST="/content/dam/test";

    @Mock
    ResourceHelper resourceHelper;

    @Mock
    ResourceResolver resourceResolver;

    @Mock
    Session session;
    @Mock
    private CSVReader csvReader;

    @Mock
    Node node;

    @Mock
    Property property;

    @InjectMocks
    UploadCSVServiceImpl uploadCSVService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testUploadCsvRecord() throws RepositoryException {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        // Mocking parameters
        String fileName = "example";
        String rootPath = CONTENT_DAM_TEST;
        when(session.getNode(CONTENT_DAM_TEST)).thenReturn(node);
        when(node.hasProperty(fileName)).thenReturn(false);
        // Calling the method under test
        Map<String, String> result = uploadCSVService.uploadCsvRecord(fileName, rootPath);
        // Verifying the result
        assertEquals(0, result.size());
    }

    @Test
    void testUploadCsvRecordValue() throws RepositoryException {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        // Mocking parameters
        String fileName = "example";
        String rootPath = CONTENT_DAM_TEST;
        when(session.getNode(rootPath)).thenReturn(node);
        when(node.hasProperty(fileName)).thenReturn(true);
        node.setProperty(fileName, rootPath);
        when(node.getProperty(fileName)).thenReturn(property);

        // Calling the method under test
        Map<String, String> result = uploadCSVService.uploadCsvRecord(fileName, rootPath);

        // Verifying the method calls
        verify(session).save();

        // Verifying the result
        assertEquals(1, result.size());
    }

    @Test
    void testUploadDataInNode() {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        // Mocking parameters
        // You may need to mock the CSVReader and provide it as a parameter if needed for this test
        String csvData = "";
        CSVReader csvReader = new CSVReader(new StringReader(csvData));
        // Calling the method under test
        String result = uploadCSVService.uploadDataInNode(csvReader, "examplecsv", "/content/mywebsite");
        // Verifying the result
        assertEquals("CSV file is empty", result);
    }

    @Test
    void testGetNodeProperties() {
        // Mocking necessary objects
        Resource nodeResource = mock(Resource.class);
        when(resourceResolver.isLive()).thenReturn(true);

        // Creating a mock ValueMap for the nodeResource
        Map<String, Object> propertiesMap = new HashMap<>();
        propertiesMap.put("property1", VALUE_1);
        propertiesMap.put("property2", VALUE_2);
        propertiesMap.put(JcrConstants.JCR_PRIMARYTYPE, JcrConstants.NT_UNSTRUCTURED); // Adding jcr:primaryType
        ValueMapDecorator valueMap = new ValueMapDecorator(propertiesMap);

        // Mocking behavior of getResourceResolver and getResource methods
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(CONTENT_DAM_TEST)).thenReturn(nodeResource);
        when(nodeResource.getValueMap()).thenReturn(valueMap);

        // Calling the method to test
        JsonObject result = uploadCSVService.getNodeProperties();

        // Verifying the behavior of the method
        assertEquals(VALUE_1, result.get("property1").getAsString());
        assertTrue(result.has("property2"));
        assertFalse(result.has(JcrConstants.JCR_PRIMARYTYPE));
    }

    @Test
    void testUploadDataInNode_ValidData() throws RepositoryException, IOException, CsvException {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        String fileName = "test.csv";
        String rootPath = CONTENT_DAM_TEST;
        List<String[]> rows = new ArrayList<>();
        String[] headers = {"key1", "key2", "key3"};
        rows.add(headers);
        String[] row1 = {VALUE_1, VALUE_2, "value3"};
        rows.add(row1);
        when(csvReader.readAll()).thenReturn(rows);
        when(resourceHelper.getResourceResolver().adaptTo(Session.class)).thenReturn(session);
        Node rootNode = mock(Node.class);
        Node fileNode = mock(Node.class);

        when(session.getNode(rootPath)).thenReturn(rootNode);
        when(rootNode.hasNode(fileName)).thenReturn(true);
        when(rootNode.getNode(fileName)).thenReturn(rootNode);
        when(rootNode.addNode(fileName)).thenReturn(fileNode);
        when(fileNode.addNode("item1", JcrConstants.NT_UNSTRUCTURED)).thenReturn(fileNode);
        String result = uploadCSVService.uploadDataInNode(csvReader, fileName, rootPath);

        assertEquals("Item data has been stored", result);
    }

    @Test
    void testUploadDataInNode_EmptyFileName() {
        String fileName = "";
        String rootPath = CONTENT_DAM_TEST;

        String result = uploadCSVService.uploadDataInNode(csvReader, fileName, rootPath);

        assertEquals("File Name is Empty", result);
    }

    @Test
    void testUploadDataInNode_EmptyRootPath() {
        String fileName = "test";
        String rootPath = "";

        String result = uploadCSVService.uploadDataInNode(csvReader, fileName, rootPath);

        assertEquals("Root path is Empty", result);
    }

    @Test
    void testUploadDataInNode_Session_null() throws IOException, CsvException {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        String fileName = "test";
        String rootPath = CONTENT_DAM_TEST;
        List<String[]> rows = new ArrayList<>();
        String[] headers = {"key1", "key2", "key3"};
        rows.add(headers);
        String[] row1 = {VALUE_1, VALUE_2, "value3"};
        rows.add(row1);
        when(csvReader.readAll()).thenReturn(rows);
        String result = uploadCSVService.uploadDataInNode(csvReader, fileName, rootPath);
        assertEquals("Failed to adapt ResourceResolver to Session", result);
    }
    @Test
     void testUploadDataInNode_CsvException() throws Exception {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(csvReader.readAll()).thenThrow(new IOException("CSV read error"));
        String result = uploadCSVService.uploadDataInNode(csvReader, "fileName", "rootPath");
        assertEquals("Error uploading CSV data", result);
    }
    @Test
     void testUploadCsvRecord_RepositoryException() throws RepositoryException {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getNode(anyString())).thenThrow(new RepositoryException("Repository exception"));

        Map<String, String> result = uploadCSVService.uploadCsvRecord("fileName", "rootPath");

        verify(session, never()).save(); // Ensure session.save() is not called
        assertEquals(0, result.size()); // Ensure empty map is returned
    }
    @Test
     void testGetNodeProperties_RuntimeException() {
        Resource nodeResource = mock(Resource.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(nodeResource);
        when(nodeResource.getValueMap()).thenThrow(new RuntimeException("Runtime exception"));

        JsonObject properties = uploadCSVService.getNodeProperties();

        assertEquals(0, properties.entrySet().size()); // Ensure properties are empty
    }
}
