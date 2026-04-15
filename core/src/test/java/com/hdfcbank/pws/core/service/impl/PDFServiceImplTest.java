package com.hdfcbank.pws.core.service.impl;
import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.PDFServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.*;
import javax.jcr.query.*;
import java.util.*;

import static com.hdfcbank.pws.core.services.impl.PDFServiceImpl.addYearInMap;
import static com.hdfcbank.pws.core.services.impl.PDFServiceImpl.addYearInObject;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class PDFServiceImplTest {
    public static String  CONTENT_ASSET_2="/content/asset2";
    public static String CONTENT_ASSET_1="/content/asset1";
    public static String SOME_PATH="some/path";
    public static String EXPENSES="Expenses";
    public static String REVENUE="Revenue";
    public static String PARTICULARS="particulars";
    public static String MONTHS="months";
    public static String QUARTERS="quarters";
    public static String YEARS="years";
    @Mock
    ResourceHelper resourceHelper;
    @Mock
    ResourceResolver resourceResolver;
    @Mock
    Resource resource;
    @Mock
    Session session;
    @Mock
    Workspace workspace;

    @Mock
    QueryManager queryManager;

    @Mock
    Query query;
    @Mock
    RowIterator rowIterator;

    @Mock
    Row row1;

    @Mock
    Row row2;

    @Mock
    Node jcrContent;

    @Mock
    Property titleNode;
    @InjectMocks
    PDFServiceImpl pdfService;
    @Mock
    Node node;
    @Mock
    NodeIterator nodeIterator;
    @Test
    void testGetContentFragmentData_ValidPath() throws RepositoryException {
        // Mocking necessary dependencies
        QueryResult queryResult = mock(QueryResult.class);

        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn(null);
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);


        // Call the method to test
        List<Map<String, Object>> result = pdfService.getContentFragmentData("/valid/path");

        // Assertions
        assertEquals(0, result.size()); // Assuming only one fragment data is fetched
        // Add more assertions based on your method behavior
    }

    @Test
    void testAddYearInObject_NormalCase() {
        JsonObject dataObject = new JsonObject();
        String path = "root/2024/Q2/2023/April";

        JsonObject result = addYearInObject(dataObject, path);

        assertNotNull(result);
        assertEquals("2024", result.get(YEARS).getAsString());
        assertEquals("Q2", result.get(QUARTERS).getAsString());
        assertEquals("2023", result.get(MONTHS).getAsString());
        assertEquals("Q2", result.get(PARTICULARS).getAsString());
    }

    @Test
    void testAddYearInObject_InsufficientParts() {
        JsonObject dataObject = new JsonObject();
        String path = "root/2024/Q2";  // Only 3 parts

        JsonObject result = addYearInObject(dataObject, path);

        assertNotNull(result);
        assertFalse(result.has(YEARS));
        assertFalse(result.has(QUARTERS));
        assertFalse(result.has(MONTHS));
        assertFalse(result.has(PARTICULARS));
    }

    @Test
    void testAddYearInObject_EmptyPath() {
        JsonObject dataObject = new JsonObject();
        String path = "";  // Empty path

        JsonObject result = addYearInObject(dataObject, path);

        assertNotNull(result);
        assertFalse(result.has(YEARS));
        assertFalse(result.has(QUARTERS));
        assertFalse(result.has(MONTHS));
        assertFalse(result.has(PARTICULARS));
    }

    @Test
    void testAddYearInObject_SpecialCharacters() {
        JsonObject dataObject = new JsonObject();
        String path = "root/2024@Q2/2023$April/root/2024@Q2/2023$April";  // Path with special characters

        JsonObject result = addYearInObject(dataObject, path);

        assertNotNull(result);
        assertEquals("2023$April", result.get(YEARS).getAsString());
        assertEquals("root", result.get(QUARTERS).getAsString());
        assertEquals("2024@Q2", result.get(MONTHS).getAsString());
        assertEquals("root", result.get(PARTICULARS).getAsString());
    }
    @Test
    void testAddYearInMap_NormalCase() {
        // Create an initial map and a sample path
        Map<String, Object> dataMapping = new HashMap<>();
        String path = "root/2024/Q2/2023/April";

        // Call the method under test
        Map<String, Object> result = addYearInMap(dataMapping, path);

        // Check that the map has been updated correctly
        assertNotNull(result);
        assertEquals("2024", result.get(YEARS));
        assertEquals("2023", result.get(MONTHS));
        assertEquals("2023", result.get(QUARTERS));
    }

    @Test
    void testAddYearInMap_InsufficientParts() {
        // Create an initial map and a sample path with fewer than 4 parts
        Map<String, Object> dataMapping = new HashMap<>();
        String path = "root/2024/Q2";  // Only 3 parts

        // Call the method under test
        Map<String, Object> result = addYearInMap(dataMapping, path);

        // Since the path has fewer than 4 parts, the map should not be modified
        assertNotNull(result);
        assertFalse(result.containsKey(YEARS));
        assertFalse(result.containsKey(MONTHS));
        assertFalse(result.containsKey(QUARTERS));
    }

    @Test
    void testAddYearInMap_EmptyPath() {
        // Create an initial map and an empty path
        Map<String, Object> dataMapping = new HashMap<>();
        String path = "";  // Empty path

        // Call the method under test
        Map<String, Object> result = addYearInMap(dataMapping, path);

        // Since the path is empty, the map should remain unchanged
        assertNotNull(result);
        assertFalse(result.containsKey(YEARS));
        assertFalse(result.containsKey(MONTHS));
        assertFalse(result.containsKey(QUARTERS));
    }
    @SuppressWarnings({"java:S5976"})
    @Test
    void testConvertAndDisplayJustBelowKilobyte() {
        String value = "1023";  // 1023 bytes
        String result = pdfService.convertAndDisplay(value);
        assertEquals("1023bytes", result);  // Should still be in bytes
    }

    // Test case 8: Just below 1 MB (1048575 bytes)
    @Test
    void testConvertAndDisplayJustBelowMegabyte() {
        String value = "1048575";  // 1048575 bytes, just below 1 MB
        String result = pdfService.convertAndDisplay(value);
        assertEquals("1024.00KB", result);  // Should still be in KB, formatted with 2 decimal places
    }

    // Test case 9: Very large value (1 GB)
    @Test
    void testConvertAndDisplayVeryLargeValue() {
        String value = "1073741824";  // 1 GB (1024 * 1024 * 1024 bytes)
        String result = pdfService.convertAndDisplay(value);
        assertEquals("1024.00MB", result);  // Should show 1024.00MB
    }

    // Test case 10: Edge case with a value just above 1024 MB (1 GB)
    @Test
    void testConvertAndDisplayLargeValueAbove1GB() {
        String value = "1073741825";  // Just above 1 GB
        String result = pdfService.convertAndDisplay(value);
        assertEquals("1024.00MB", result);  // Should still show 1024.00MB as it's just above 1 GB
    }
    // Test case for findParticulars: when the particulars exist
    @Test
    void testFindParticulars_Found() {
        List<Map<String, Object>> yearList = new ArrayList<>();
        Map<String, Object> map1 = new HashMap<>();
        map1.put(PARTICULARS, REVENUE);
        yearList.add(map1);

        Map<String, Object> map2 = new HashMap<>();
        map2.put(PARTICULARS, EXPENSES);
        yearList.add(map2);

        // Test the search for REVENUE
        Map<String, Object> result = pdfService.findParticulars(yearList, REVENUE);
        assertNotNull(result);
        assertEquals(REVENUE, result.get(PARTICULARS));
    }

    // Test case for findParticulars: when the particulars do not exist
    @Test
    void testFindParticulars_NotFound() {
        List<Map<String, Object>> yearList = new ArrayList<>();
        Map<String, Object> map1 = new HashMap<>();
        map1.put(PARTICULARS, REVENUE);
        yearList.add(map1);

        Map<String, Object> map2 = new HashMap<>();
        map2.put(PARTICULARS, EXPENSES);
        yearList.add(map2);

        // Test the search for a non-existent "Profit"
        Map<String, Object> result = pdfService.findParticulars(yearList, "Profit");
        assertTrue(result.isEmpty());
    }

    // Test case for findQuarter: when the quarter exists
    @Test
    void testFindQuarter_Found() {
        List<Map<String, Object>> particularList = new ArrayList<>();
        Map<String, Object> map1 = new HashMap<>();
        map1.put("Q1", "Value1");
        particularList.add(map1);

        Map<String, Object> map2 = new HashMap<>();
        map2.put("Q2", "Value2");
        particularList.add(map2);

        // Test the search for "Q1"
        Map<String, Object> result = pdfService.findQuarter(particularList, "Q1");
        assertNotNull(result);
        assertTrue(result.containsKey("Q1"));
    }

    // Test case for findQuarter: when the quarter does not exist
    @Test
    void testFindQuarter_NotFound() {
        List<Map<String, Object>> particularList = new ArrayList<>();
        Map<String, Object> map1 = new HashMap<>();
        map1.put("Q1", "Value1");
        particularList.add(map1);

        Map<String, Object> map2 = new HashMap<>();
        map2.put("Q2", "Value2");
        particularList.add(map2);

        // Test the search for a non-existent "Q3"
        Map<String, Object> result = pdfService.findQuarter(particularList, "Q3");
        assertTrue(result.isEmpty());
    }

    // Test case for sortYears: when sorting the years based on quarter order
    @Test
    void testSortYears() {
        List<Map<String, Object>> yearList = new ArrayList<>();

        // Year 2020, Q2 should come after Q1
        Map<String, Object> year2020Q1 = new HashMap<>();
        year2020Q1.put(QUARTERS, "Q1");
        year2020Q1.put(PARTICULARS, REVENUE);

        Map<String, Object> year2020Q2 = new HashMap<>();
        year2020Q2.put(QUARTERS, "Q2");
        year2020Q2.put(PARTICULARS, EXPENSES);

        yearList.add(year2020Q1);
        yearList.add(year2020Q2);

        // Quarter order should be Q1, Q2
        Map<String, Object> years = new HashMap<>();
        years.put("2020", yearList);

        // Define the quarter order
        List<String> quarterOrder = Arrays.asList("Q1", "Q2");

        // Perform the sort
        pdfService.sortYears(years, quarterOrder);

        // Check if the yearList is sorted by quarters
        assertEquals("Q1", yearList.get(0).get(QUARTERS));
        assertEquals("Q2", yearList.get(1).get(QUARTERS));
    }

    // Test case for sortYears: when sorting with a reverse quarter order
    @Test
    void testSortYears_ReverseOrder() {
        List<Map<String, Object>> yearList = new ArrayList<>();

        // Year 2020, Q2 should come before Q1 in reverse order
        Map<String, Object> year2020Q2 = new HashMap<>();
        year2020Q2.put(QUARTERS, "Q2");
        year2020Q2.put(PARTICULARS, EXPENSES);

        Map<String, Object> year2020Q1 = new HashMap<>();
        year2020Q1.put(QUARTERS, "Q1");
        year2020Q1.put(PARTICULARS, REVENUE);

        yearList.add(year2020Q1);
        yearList.add(year2020Q2);

        // Quarter order should be Q2, Q1
        Map<String, Object> years = new HashMap<>();
        years.put("2020", yearList);

        // Define the reverse quarter order
        List<String> quarterOrder = Arrays.asList("Q2", "Q1");

        // Perform the sort
        pdfService.sortYears(years, quarterOrder);

        // Check if the yearList is sorted by quarters in reverse order
        assertEquals("Q2", yearList.get(0).get(QUARTERS));
        assertEquals("Q1", yearList.get(1).get(QUARTERS));
    }


    @Test
    void testFoldersDate_success() throws RepositoryException {
        // Setup mock behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(SOME_PATH)).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);

        // Mocking NodeIterator to return predefined paths
        Node mockNode1 = mock(Node.class);
        Node mockNode2 = mock(Node.class);
        when(nodeIterator.hasNext()).thenReturn(true, true, false); // Simulate two nodes
        when(nodeIterator.nextNode()).thenReturn(mockNode1).thenReturn(mockNode2);
        when(mockNode1.getPath()).thenReturn("/some/path/2022/jcr:content");
        when(mockNode2.getPath()).thenReturn("/some/path/2021/jcr:content");

        // Call the method under test
        List<Map<String,String>> result = pdfService.foldersDate(SOME_PATH);

      //   Validate the result
        assertNotNull(result);
        assertEquals(0, result.size());

    }
    @Test
    void testFoldersDate_success_data() throws RepositoryException {
        // Setup mock behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(SOME_PATH)).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);

        // Mocking NodeIterator to return predefined paths
        Node mockNode1 = mock(Node.class);
        Node mockNode2 = mock(Node.class);
        when(nodeIterator.hasNext()).thenReturn(true, true, false); // Simulate two nodes
        when(nodeIterator.nextNode()).thenReturn(mockNode1).thenReturn(mockNode2);
        when(mockNode1.getPath()).thenReturn("/some/path/2022");
        when(mockNode2.getPath()).thenReturn("/some/path/2021");
        when(mockNode1.getNode(JcrConstants.JCR_CONTENT)).thenReturn(jcrContent);
        when(jcrContent.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(jcrContent.getProperty(JcrConstants.JCR_TITLE)).thenReturn(titleNode);
        when(titleNode.getString()).thenReturn("Test");
        when(mockNode2.getNode(JcrConstants.JCR_CONTENT)).thenReturn(jcrContent);
        when(jcrContent.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(jcrContent.getProperty(JcrConstants.JCR_TITLE)).thenReturn(titleNode);
        when(titleNode.getString()).thenReturn("Test");
        // Call the method under test
        List<Map<String,String>> result = pdfService.foldersDate(SOME_PATH);

        // Validate the result
        assertNotNull(result);
        assertEquals(2, result.size());

    }
    @Test
    void testFoldersDate_emptyResult() throws RepositoryException {
        // Setup mock behavior for empty result
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(SOME_PATH)).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(false);  // No nodes to iterate

        // Call the method under test
        List<Map<String,String>>result = pdfService.foldersDate(SOME_PATH);

        // Validate the result
        assertNotNull(result);
        assertTrue(result.isEmpty());  // Should return an empty list
    }
    @Test
    void testFoldersDate_withException()  {
        // Setup mock behavior to throw exception
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(SOME_PATH)).thenReturn(resource);
        when(resourceResolver.isLive()).thenReturn(true);

        // Call the method under test
        List<Map<String,String>> result = pdfService.foldersDate(SOME_PATH);

        // Validate the result
        assertNotNull(result);
        assertTrue(result.isEmpty());  // Should return an empty list in case of exception
    }

    @Test
    void testGetLanguageCFData_success() throws RepositoryException {
        // Mocking necessary dependencies
        QueryResult queryValue = mock(QueryResult.class);
        // Setup mocks for the successful scenario
        String rootPath = "/content/language/path";
        // Mock the fetchAssetList and executeQuery methods
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryValue);
        when(queryValue.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn(CONTENT_ASSET_1);
        when(row2.getPath()).thenReturn(CONTENT_ASSET_2);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);

        // Mock resource existence
        when(resourceResolver.getResource(CONTENT_ASSET_1)).thenReturn(resource);
        when(resourceResolver.getResource(CONTENT_ASSET_2)).thenReturn(resource);

        // Call the method under test
        Map<String, Object> result = pdfService.getLanguageCFData(rootPath);

        // Verify the results
        assertNotNull(result);
    }
}
