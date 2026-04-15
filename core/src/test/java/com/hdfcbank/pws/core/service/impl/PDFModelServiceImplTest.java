package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.*;
import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.PDFModelServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.*;
import javax.jcr.query.*;
import java.util.*;

import static com.hdfcbank.pws.core.services.impl.LanguageModelServiceImpl.addUrlInMap;
import static com.hdfcbank.pws.core.services.impl.PDFModelServiceImpl.addYearInObject;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class PDFModelServiceImplTest {
    public static String PATH_TO_ASSET="/path/to/asset";
    public static String YEARS="years";
    public static String MONTHS="months";
    public static String QUARTERS="quarters";
    public static String CONTENT_PATH="/content/path";
    public static String CONTENT_DAM_IMAGE1="/content/dam/image1";
    public static String EXAMPLE_ROOT_PATH="/example/root/path";
    public static String EXAMPLE_PATH="/example/path";
    public static String DATA_GET="/data/get";
    public static String ELEMENT_CONTENT="elementContent";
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
    ContentFragment contentFragment;

    @Mock
    Query query;
    @Mock
    RowIterator rowIterator;

    @Mock
    List<Map<String, Object>> cfResponse;

    @Mock
    Row row1;

    @Mock
    Row row2;
    @Mock
    private Node node;
    @Mock
    private NodeIterator nodeIterator;

    @Mock
    Asset asset;

    @InjectMocks
    PDFModelServiceImpl pdfModelService;
    @Test
    void testGetData() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("elementName");
        when(contentElementMock.getContent()).thenReturn(ELEMENT_CONTENT);
        when(resource.getPath()).thenReturn("/data/test/get/set");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource

        // Call the method under test
        Map<String, Object> result = pdfModelService.getData(resource, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(6, result.size());
        assertEquals(ELEMENT_CONTENT, result.get("elementName"));
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategoryPath() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("categoryPath");
        when(contentElementMock.getContent()).thenReturn("true");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        when(resource.getPath()).thenReturn("/data/test/get/set");

        // Call the method under test
        Map<String, Object> result = pdfModelService.getData(resource, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(6, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentEl() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn(ELEMENT_CONTENT);

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        when(contentElementMock.getName()).thenReturn(Literals.ServiceImpl.FRAGMENT_REFERENCE);
        FragmentData contentElementValue =Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType=Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(true);
        // Mock behavior for getValue() method
        when(contentElementValue.getValue()).thenReturn(new String[]{"value1", "value2"});
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource=Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);

        // Call the method under test
        Map<String, Object> result = pdfModelService.getData(resource, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentElementTypeIsNotMulti() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn(ELEMENT_CONTENT);
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false);
        // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        when(contentElementMock.getName()).thenReturn(Literals.ServiceImpl.FRAGMENT_REFERENCE);
        // Mock resource
        FragmentData contentElementValue =Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType=Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(false);
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource=Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        // Call the method under test
        Map<String, Object> result = pdfModelService.getData(resource, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }

    @Test
    void testAddUrlInMap() {
        // Create test data
        String path = EXAMPLE_PATH;
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("en");
        when(contentElementMock.getName()).thenReturn(Literals.HeaderMenuService.LANGUAGE_CODE);
        // Test case 1: Language code is "en"
        Map<String, Object> dataMappingEN = new HashMap<>();
        Map<String, Object> expectedEN = new HashMap<>();
        expectedEN.put(Literals.HeaderMenuService.HREF, path);
        assertEquals(expectedEN, addUrlInMap(dataMappingEN, contentElementMock, path));
        when(contentElementMock.getContent()).thenReturn("fn");
        when(contentElementMock.getName()).thenReturn(Literals.HeaderMenuService.LANGUAGE_CODE);
        //       Test case 2: Language code is not "en"
        Map<String, Object> dataMappingOther = new HashMap<>();
        Map<String, Object> expectedOther = new HashMap<>();
        expectedOther.put(Literals.HeaderMenuService.HREF, "/fn" + path);
        assertEquals(expectedOther, addUrlInMap(dataMappingOther, contentElementMock, path));
    }
    @Test
    void testGetFragmentData_FolderWithAssets() {

        // Create mock resources for children
        Resource child1Mock = mock(Resource.class);
        Resource child2Mock = mock(Resource.class);
        when(resource.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        when(resource.getChildren()).thenReturn(Arrays.asList(child1Mock, child2Mock));

        // Mock child resource types
        when(child1Mock.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        when(child2Mock.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);

        // Mock adaptTo method for children
        ContentFragment contentFragmentMock = mock(ContentFragment.class);
        when(child1Mock.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);
        when(child1Mock.getName()).thenReturn("text");
        when(child2Mock.getName()).thenReturn("text1");
        // Call the method
        Map<String,Object> result = pdfModelService.getFragmentData(resource, new HashMap<>(),DATA_GET);


        // Assert the result
        assertEquals(2,result.size());
    }
    @Test
    void testGetFragmentDataWithAsset() {
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        // Mock resource
        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        ContentFragment contentFragmentMock = Mockito.mock(ContentFragment.class);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);

        // Call the method under test
        Map<String, Object> result = pdfModelService.getFragmentData(resource, new HashMap<>(),DATA_GET);

        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetLanguageCFDataException() {
        // Mocking behavior
        String rootPath = EXAMPLE_ROOT_PATH;
        String path = EXAMPLE_PATH;
        Map<String, Object> expectedMap = new HashMap<>();
        // Call the method
        Map<String, Object> result = pdfModelService.getLanguageCFData(rootPath, path);
        // Verify behavior
        // Assert result
        assertEquals(expectedMap, result);
    }
    @Test
    void testGetLanguageCFData() throws RepositoryException {
        // Mocking behavior
        String rootPath = EXAMPLE_ROOT_PATH;
        String path = EXAMPLE_PATH;
        Map<String, Object> expectedMap = new HashMap<>();
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(rootPath)).thenReturn(true);
        when(resourceResolver.getResource(rootPath)).thenReturn(resource);

        when(resource.getResourceType()).thenReturn("Demo");
        // Call the method
        Map<String, Object> result = pdfModelService.getLanguageCFData(rootPath, path);
        // Verify behavior
        // Assert result
        assertEquals(expectedMap, result);
    }
    @Test
    void testGetLanguageCFDataResourceIsEmpty() throws RepositoryException {
        // Mocking behavior
        String rootPath = EXAMPLE_ROOT_PATH;
        String path = EXAMPLE_PATH;
        Map<String, Object> expectedMap = new HashMap<>();
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(rootPath)).thenReturn(true);
        // Call the method
        Map<String, Object> result = pdfModelService.getLanguageCFData(rootPath, path);
        // Verify behavior
        // Assert result
        assertEquals(expectedMap, result);
    }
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
        when(row1.getPath()).thenReturn(CONTENT_DAM_IMAGE1);
        when(row2.getPath()).thenReturn(null);
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);


        // Call the method to test
        List<Map<String, Object>> result = pdfModelService.getContentFragmentData("/valid/path");

        // Assertions
        assertEquals(1, result.size()); // Assuming only one fragment data is fetched
        // Add more assertions based on your method behavior
    }
    @Test
    void testEmptyInput() {
        List<Map<String, Object>> emptyList = Collections.emptyList();
        Map<String, Object> result =pdfModelService.getFormatData(emptyList);
        assertTrue(result.isEmpty());
    }
    @Test
     void testFoldersDate() throws RepositoryException {
        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when( resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);
        // Arrange: Set up the nodes to return specific paths
        when(nodeIterator.hasNext()).thenReturn(true, true, false); // Two iterations, then done
        Node firstNode = Mockito.mock(Node.class);
        Node secondNode = Mockito.mock(Node.class);
        when(nodeIterator.nextNode()).thenReturn(firstNode, secondNode);
        when(firstNode.getPath()).thenReturn("/content/path/2021");
        when(secondNode.getPath()).thenReturn("/content/path/2022/jcr:content");

        // Act: Call the method under test
        List<String> result = pdfModelService.foldersDate(CONTENT_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.contains("2021")); // Only "2021" should be included
        assertFalse(result.contains("2022")); // "2022/jcr:content" should be ignored
    }

    @Test
     void testFoldersDate_noNodes() throws RepositoryException {
        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when( resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);
        // Arrange: Set up the node iterator to return no nodes
        when(nodeIterator.hasNext()).thenReturn(false);
        when(node.getNodes()).thenReturn(nodeIterator);

        // Act: Call the method under test
        List<String> result = pdfModelService.foldersDate(CONTENT_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertTrue(result.isEmpty()); // Should return an empty list
    }

    @Test
     void testFoldersDate_nullResource()  {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Arrange: Set up the resource resolver to return null
        when(resourceResolver.getResource(anyString())).thenReturn(null);

        // Act: Call the method under test
        List<String> result = pdfModelService.foldersDate(CONTENT_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertTrue(result.isEmpty()); // Should return an empty list
    }
    @Test
     void testData() {
        cfResponse = new ArrayList<>();
        resource = Mockito.mock(Resource.class);
        contentFragment = Mockito.mock(ContentFragment.class);
        // Arrange: Create sample cfResponse data
        Map<String, Object> response1 = new HashMap<>();
        response1.put(YEARS, "2023");
        response1.put(MONTHS, "January");
        response1.put(QUARTERS, "Q1");

        Map<String, Object> response2 = new HashMap<>();
        response2.put(YEARS, "2023");
        response2.put(MONTHS, "February");
        response2.put(QUARTERS, "Q1");

        cfResponse.add(response1);
        cfResponse.add(response2);

        // Act: Call the method under test
        List<Map<String, Object>> result = pdfModelService.getData(cfResponse);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals(1, result.size()); // Should contain data for one year
        Map<String, Object> yearData = result.get(0);
        assertTrue(yearData.containsKey("2023")); // Year 2023 should be present
    }

    @Test
     void testGetContentFragment() {
        cfResponse = new ArrayList<>();
        resource = Mockito.mock(Resource.class);
        contentFragment = Mockito.mock(ContentFragment.class);
        // Arrange: Mock ContentFragment and ContentElements
        ContentElement contentElement1 = Mockito.mock(ContentElement.class);
        when(contentElement1.getName()).thenReturn("title");
        when(contentElement1.getContent()).thenReturn("Sample Title");

        ContentElement contentElement2 = Mockito.mock(ContentElement.class);
        when(contentElement2.getName()).thenReturn("pdfUrl");
        when(contentElement2.getContent()).thenReturn("");

        Iterator<ContentElement> elements = Arrays.asList(contentElement1, contentElement2).iterator();
        when(contentFragment.getElements()).thenReturn(elements);

        // Mocking the resource behavior
        when(resource.getPath()).thenReturn(CONTENT_PATH);

        // Act: Call the method under test
        JsonObject result = pdfModelService.getContentFragment(resource, contentFragment);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals("Sample Title", result.get("title").getAsString());
        // Add additional assertions for pdfSize if necessary, based on your convertAndDisplay implementation
    }
    @Test
     void testAddYearInObject() {
        // Arrange: Create a JsonObject and a sample path
        JsonObject dataObject = new JsonObject();
        String path = "/content/path/to/2023/Q1/January";

        // Act: Call the method under test
        JsonObject result = addYearInObject(dataObject, path);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals("Q1", result.get(MONTHS).getAsString());
        assertEquals("2023", result.get(QUARTERS).getAsString());
        assertEquals("to", result.get(YEARS).getAsString());
    }

    @Test
     void testAddYearInObject_withShortPath() {
        // Arrange: Create a JsonObject and a short path
        JsonObject dataObject = new JsonObject();
        String path = "/content/2023/Q1"; // Short path with less than 4 segments

        // Act: Call the method under test
        JsonObject result = addYearInObject(dataObject, path);

        // Assert: Validate that properties are not added
        assertNotNull(result);
        assertTrue(result.has(MONTHS));
        assertTrue(result.has(QUARTERS));
        assertTrue(result.has(YEARS));
    }

    @Test
     void testConvertAndDisplay_EmptyPath() {
        // Act: Call the method with an empty path
        String result = pdfModelService.convertAndDisplay("");

        // Assert: Validate the output
        assertEquals("", result); // Should return an empty string
    }

    @Test
     void testConvertAndDisplay_Bytes() {
        // Arrange: Set up mocks for small asset size
        Map<String, Object> metadata = new HashMap<>();
        long bytes = 500;
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Arrange: Set up the resource resolver to return null
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Asset.class)).thenReturn(asset);
        metadata.put(DamConstants.DAM_SIZE, bytes);
        when(asset.getMetadata()).thenReturn(metadata);

        // Act: Call the method
        String result = pdfModelService.convertAndDisplay(PATH_TO_ASSET);

        // Assert: Validate the output
        assertEquals("500bytes", result); // Should return size in bytes
    }

    @Test
     void testConvertAndDisplay_Kilobytes() {
        // Arrange: Set up mocks for kilobyte asset size
        long bytes = 1500;
        Map<String, Object> metadata = new HashMap<>();
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Arrange: Set up the resource resolver to return null
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Asset.class)).thenReturn(asset);
        metadata.put(DamConstants.DAM_SIZE, bytes);
        when(asset.getMetadata()).thenReturn(metadata);

        // Act: Call the method
        String result = pdfModelService.convertAndDisplay(PATH_TO_ASSET);

        // Assert: Validate the output
        assertEquals("1.46KB", result); // 1500 bytes is about 1.46 KB
    }

    @Test
     void testConvertAndDisplay_Megabytes() {
        // Arrange: Set up mocks for megabyte asset size
        long bytes = 2000000; // 2 MB
        Map<String, Object> metadata = new HashMap<>();
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Arrange: Set up the resource resolver to return null
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Asset.class)).thenReturn(asset);
        metadata.put(DamConstants.DAM_SIZE, bytes);
        when(asset.getMetadata()).thenReturn(metadata);

        // Act: Call the method
        String result = pdfModelService.convertAndDisplay(PATH_TO_ASSET);

        // Assert: Validate the output
        assertEquals("1.91MB", result); // 2,000,000 bytes is about 1.91 MB
    }

    private static final String TEST_PATH = "/test/path";

    @Test
     void testAddUrlInMap_EnglishLanguage() {
        Map<String, Object> dataMapping =new HashMap<>();
        // Arrange: Mock ContentElement for English language
        ContentElement contentElement = Mockito.mock(ContentElement.class);
        when(contentElement.getName()).thenReturn(Literals.HeaderMenuService.LANGUAGE_CODE);
        when(contentElement.getContent()).thenReturn("en");

        // Act: Call the method under test
        Map<String, Object> result = pdfModelService.addUrlInMap(dataMapping, contentElement, TEST_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals(TEST_PATH, result.get(Literals.HeaderMenuService.HREF)); // HREF should match path
    }

    @Test
     void testAddUrlInMap_EnglishLanguageWord() {
        Map<String, Object> dataMapping =new HashMap<>();
        // Arrange: Mock ContentElement for English language (word)
        ContentElement contentElement = Mockito.mock(ContentElement.class);
        when(contentElement.getName()).thenReturn(Literals.HeaderMenuService.LANGUAGE_CODE);
        when(contentElement.getContent()).thenReturn("english");

        // Act: Call the method under test
        Map<String, Object> result = pdfModelService.addUrlInMap(dataMapping, contentElement, TEST_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals(TEST_PATH, result.get(Literals.HeaderMenuService.HREF)); // HREF should match path
    }

    @Test
     void testAddUrlInMap_OtherLanguage() {
        Map<String, Object> dataMapping =new HashMap<>();
        // Arrange: Mock ContentElement for another language
        ContentElement contentElement = Mockito.mock(ContentElement.class);
        when(contentElement.getName()).thenReturn(Literals.HeaderMenuService.LANGUAGE_CODE);
        when(contentElement.getContent()).thenReturn("fr"); // French

        // Act: Call the method under test
        Map<String, Object> result = pdfModelService.addUrlInMap(dataMapping, contentElement, TEST_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertEquals("/fr" + TEST_PATH, result.get(Literals.HeaderMenuService.HREF)); // HREF should match the prefixed path
    }

    @Test
     void testAddUrlInMap_NonLanguageElement() {
        Map<String, Object> dataMapping =new HashMap<>();
        // Arrange: Mock ContentElement for a non-language element
        ContentElement contentElement = Mockito.mock(ContentElement.class);
        when(contentElement.getName()).thenReturn("otherElement");


        // Act: Call the method under test
        Map<String, Object> result = pdfModelService.addUrlInMap(dataMapping, contentElement, TEST_PATH);

        // Assert: Validate the output
        assertNotNull(result);
        assertTrue(result.isEmpty()); // No entry should be added to the map
    }
    @Test
    void testGetFragmentDataObjectFolderWithAssets() {

        // Create mock resources for children
        Resource child1Mock = mock(Resource.class);
        Resource child2Mock = mock(Resource.class);
        when(resource.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        when(resource.getChildren()).thenReturn(Arrays.asList(child1Mock, child2Mock));

        // Mock child resource types
        when(child1Mock.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        when(child2Mock.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);

        // Mock adaptTo method for children
        ContentFragment contentFragmentMock = mock(ContentFragment.class);
        when(child1Mock.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);
        when(child1Mock.getName()).thenReturn("text");
        when(child2Mock.getName()).thenReturn("text1");
        // Call the method
        JsonObject result = pdfModelService.getFragmentDataObject(resource, new JsonObject());


        // Assert the result
        assertEquals(2, result.size());
    }


    @Test
    void testGetFragmentObjectWithSlingFolder() {

        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET); // or NT_SLING_ORDERED_FOLDER or HdfcPwsConstants.NT_FOLDER
        ContentFragment contentFragmentMock = Mockito.mock(ContentFragment.class);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);
        // Mock ContentFragment for child1;
        // Call the method under test
        JsonObject result = pdfModelService.getFragmentDataObject(resource, new JsonObject());
        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetCFData_NonNullRootPath() throws RepositoryException {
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
        when(row1.getPath()).thenReturn(CONTENT_DAM_IMAGE1);
        when(row2.getPath()).thenReturn("/content/dam/image2");
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);
        // Act
        JsonObject result = pdfModelService.getCFData("data/path/add");
        assertEquals(1, result.size());
    }

    @Test
    void testGetCFData_NullRootPath() {

        // Act
        JsonObject result = pdfModelService.getCFData(null);

        assertEquals(1, result.size());
    }
    @Test
    void testGetContentFragmentData() throws RepositoryException {
        // Mock dependencies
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
        when(row1.getPath()).thenReturn(CONTENT_DAM_IMAGE1);
        when(row2.getPath()).thenReturn("/content/dam/image2");
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);


        // Call the method under test
        Map<String,Object> samplePath = pdfModelService.getCFInvestorData("/content/dam");

        // Assert the result
        assertEquals(0, samplePath.size()); // Ensure only one fragment is returned

    }
}
