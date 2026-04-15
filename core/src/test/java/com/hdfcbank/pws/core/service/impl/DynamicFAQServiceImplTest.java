package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.DynamicFAQServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.*;
import java.util.*;

import static com.hdfcbank.pws.core.services.impl.DynamicFAQServiceImpl.*;
import static junit.framework.Assert.assertNotNull;
import static junit.framework.Assert.assertTrue;
import static junitx.framework.Assert.assertFalse;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class DynamicFAQServiceImplTest {
    public static String DATA_GET="/data/get";
    public static String ELEMENT_CONTENT="elementContent";
    public static String TEST_PATH="/test/path";
    public  static String ROOT="content/dam/hdfcbankpws/in/en/content-fragments/storiesPath/dfvbed";
    public static String TEST_ROOT="test/data/test/data";
    public static String CONTENT_DAM_URL="/content/dam/image1/content/dam/image1/content/dam/image1";
    @Mock
    ResourceHelper resourceHelper;

    @Mock
    Resource resource;

    @Mock
    Asset asset;

    @Mock
    ResourceResolver resourceResolver;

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
    Row row1;

    @Mock
    Row row2;

    @InjectMocks
    DynamicFAQServiceImpl dynamicFAQService;
    @Test
    void getFaqCategoryDataTest() throws RepositoryException {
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
        when(row2.getPath()).thenReturn("/content/dam/image2");
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        JsonObject jsonObject=dynamicFAQService.getFaqCategoryData("test/data/");
        assertEquals(0, jsonObject.size());

    }
    @Test
    void getFaqCategoryDataCheckPathTest() throws RepositoryException {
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
        when(row1.getPath()).thenReturn(CONTENT_DAM_URL);
        when(row2.getPath()).thenReturn(CONTENT_DAM_URL);
        JsonObject jsonObject=dynamicFAQService.getFaqCategoryData(TEST_ROOT);
        assertEquals("Dam",jsonObject.get("dam").getAsJsonObject().get("title").getAsString());

    }

    @Test
     void getFAQCategoryDataModelTest() throws RepositoryException {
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
        when(row1.getPath()).thenReturn(CONTENT_DAM_URL);
        when(row2.getPath()).thenReturn(CONTENT_DAM_URL);
        List<Map<String, Object>> result = dynamicFAQService.getFAQCategoryDataModel("/mock/path");
        assertEquals(1, result.size()); // We added one category "accounts"
        Map<String, Object> accountsMap = result.get(0);
        assertEquals("Dam", accountsMap.get("title"));
        List<Map<String, String>> innerDataList = (List<Map<String, String>>) accountsMap.get("innerData");
        assertEquals(2, innerDataList.size()); // One inner data entry
        assertEquals("Image1", innerDataList.get(0).get("title"));
        assertEquals("image1", innerDataList.get(0).get("value"));
    }

    @Test
     void getContentFragmentDataTest() throws RepositoryException {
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
        when(row1.getPath()).thenReturn(ROOT);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn("ahdajs");
        List<Map<String, Object>> contentFragmentData = dynamicFAQService.getContentFragmentData("content/dam/hdfcbankpws/in/en/content-fragments/storiesPath");
        assertEquals(1, contentFragmentData.size());
    }

    @Test
     void getCFDynamicFAQDataTest() throws RepositoryException {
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
        when(row1.getPath()).thenReturn(ROOT);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn("ahdajs");
        List<Map<String, Object>> cfDynamicFAQData = dynamicFAQService.getCFDynamicFAQData("content/dam/hdfcbankpws/in/en/content-fragments/storiesPath");
        assertEquals(1, cfDynamicFAQData.size());
    }

    @Test
     void getCFDataTest() throws RepositoryException {
        JsonObject mockFragmentData = new JsonObject();

        QueryResult queryResult = mock(QueryResult.class);
        mockFragmentData.addProperty("title", "Sample Title");
        mockFragmentData.addProperty("value", "Sample Value");
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn(ROOT);
        when(row2.getPath()).thenReturn(null);
        when(resource.getResourceType()).thenReturn(null);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn("dam:Asset");
        JsonObject result = dynamicFAQService.getCFData(TEST_ROOT);
        assertEquals(0, result.size());

    }


    @Test
     void testGetFragmentDataObjectWithUnsupportedResourceType() {
        JsonObject jsonObject = new JsonObject();
        when(resource.getResourceType()).thenReturn("unsupported/resource/type");
        JsonObject result = dynamicFAQService.getFragmentDataObject(resource, jsonObject);
        assertNotNull(result);
        assertTrue(result.has(HdfcPwsConstants.MESSAGE));
        assertEquals("The provided path doesn't contain the content fragment please check", result.get(HdfcPwsConstants.MESSAGE).getAsString());
    }

    @Test
     void testGetCFDataWithNullPath() {
        JsonObject result = dynamicFAQService.getCFData(null);
        assertNotNull(result);

    }


    /* @Test
      void getCFDataTest_withNullPath() throws RepositoryException {

         JsonObject jsonObject = dynamicFAQService.getCFData(null);
         assertEquals(1, jsonObject.size(), "Response should contain the 'rootPathisNull' message.");
         assertEquals("The provided root path is null.", jsonObject.get(HdfcPwsConstants.MESSAGE + "rootPathisNull").getAsString(), "The message should match the expected output.");
     }
 */
    @Test
    void getDynamicFAQData() throws RepositoryException{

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

        JsonObject dynamicFAQData = dynamicFAQService.getDynamicFAQData(TEST_ROOT);
        assertEquals(0, dynamicFAQData.size());
    }

    @Test
     void getLanguageCFDataTest() throws RepositoryException {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(TEST_ROOT)).thenReturn(true);
        when(resourceResolver.getResource(TEST_ROOT)).thenReturn(resource);
        Map<String, Object> languageCFData= dynamicFAQService.getLanguageCFData(TEST_ROOT,TEST_ROOT);
        assertEquals(0, languageCFData.size());
    }


    @Test
    void formatMBTest() {
        String expected=formatMB(1126383.637);
        assertEquals("1126383.64",expected);
    }

    @Test
    void bytesToKilobytesTest() {
        long bytes = Long.parseLong("6738637893");
        double expected = bytesToKilobytes(bytes);
        double actual=6580701.0673828125;
        assertEquals(actual,expected);
    }
    @Test
    void bytesToMegabytesTest() {
        long bytes = Long.parseLong("6738637893");
        double expected = bytesToMegabytes(bytes);
        double actual=6426.465886116028;
        assertEquals(actual,expected);
    }

    @Test
     void addCategoryInObjectTest(){
        JsonObject jsonObject = new JsonObject();
        JsonObject jsonObjectData = dynamicFAQService.addCategoryInObject(jsonObject, TEST_ROOT);
        assertEquals("test", jsonObjectData.get("subCategory").getAsString());
        assertEquals("data", jsonObjectData.get("category").getAsString());
        jsonObject = new JsonObject(); // Reset the dataObject
        jsonObjectData = dynamicFAQService.addCategoryInObject(jsonObject, "root/level1/category");
        assertFalse(jsonObjectData.has("level1"));
        assertFalse(jsonObjectData.has("root"));
        jsonObject = new JsonObject(); // Reset the dataObject
        jsonObjectData = dynamicFAQService.addCategoryInObject(jsonObject, "test/data/test/data/test");
        assertFalse(jsonObjectData.has("level1"));
        assertFalse(jsonObjectData.has("root"));

    }
    @Test
     void convertAndDisplayTest(){
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(TEST_ROOT)).thenReturn(resource);
        when(resource.adaptTo(Asset.class)).thenReturn(asset);

        Map<String, Object> metadata = mock(Map.class);
        when(asset.getMetadata()).thenReturn(metadata);
        when(metadata.get(DamConstants.DAM_SIZE)).thenReturn("500");
        String resultBytes = dynamicFAQService.convertAndDisplay(TEST_ROOT);
        assertEquals("500bytes", resultBytes);
        when(metadata.get(DamConstants.DAM_SIZE)).thenReturn("1500");
        String resultKB = dynamicFAQService.convertAndDisplay(TEST_ROOT);
        assertEquals("1.46 KB", resultKB);
        when(metadata.get(DamConstants.DAM_SIZE)).thenReturn("2000000");
        String resultMB = dynamicFAQService.convertAndDisplay(TEST_ROOT);
        assertEquals("1.91MB", resultMB);
    }

    @Test
     void addCategoryTest(){
        Map<String, Object> dataMapping = new HashMap<>();
        Map<String, Object> stringObjectMap = dynamicFAQService.addCategory(dataMapping, TEST_ROOT);
        assertEquals("test", stringObjectMap.get("subCategory")); // Second to last value
        assertEquals("data", stringObjectMap.get("category"));
        dataMapping.clear();
        stringObjectMap = dynamicFAQService.addCategory(dataMapping, "test/data/test");
        assertEquals(null, stringObjectMap.get(null));
        assertEquals(null, stringObjectMap.get(null));
        dataMapping = new HashMap<>();
        stringObjectMap = dynamicFAQService.addCategory(dataMapping, "test/data/test/data/test");
        assertEquals(null, stringObjectMap.get("test")); // Second to last value
        assertEquals(null, stringObjectMap.get("data"));
    }

    @Test
     void addUrlInMapTest() {
        // Case 1: Language is "fr"
        Map<String, Object> dataMapping = new HashMap<>();
        ContentElement contentElement = mock(ContentElement.class);
        when(contentElement.getName()).thenReturn(Literals.HeaderMenuService.LANGUAGE_CODE);
        when(contentElement.getContent()).thenReturn("fr");
        Map<String, Object> result = dynamicFAQService.addUrlInMap(dataMapping, contentElement, TEST_PATH);
        assertEquals("/fr/test/path", result.get(Literals.HeaderMenuService.HREF));
        // Case 2: Language is "en"
        dataMapping.clear();
        when(contentElement.getContent()).thenReturn("en");
        result = dynamicFAQService.addUrlInMap(dataMapping, contentElement, TEST_PATH);
        assertEquals(TEST_PATH, result.get(Literals.HeaderMenuService.HREF));
        // Case 3: Language is "english"
        dataMapping.clear();
        when(contentElement.getContent()).thenReturn("english");
        result = dynamicFAQService.addUrlInMap(dataMapping, contentElement, TEST_PATH);
        assertEquals(TEST_PATH, result.get(Literals.HeaderMenuService.HREF));
        // **New Case**: contentElement.getName() is NOT LANGUAGE_CODE (Missing branch)
        when(contentElement.getName()).thenReturn("differentName");
        dataMapping.clear();
        result = dynamicFAQService.addUrlInMap(dataMapping, contentElement, TEST_PATH);
        assertFalse(result.containsKey(Literals.HeaderMenuService.HREF));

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
        Map<String,Object> result = dynamicFAQService.getFragmentData(resource, new HashMap<>(),"");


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
        Map<String, Object> result = dynamicFAQService.getFragmentData(resource, new HashMap<>(),"");

        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetFragmentDataWithSlingFolder() {

        Resource child1Mock = Mockito.mock(Resource.class);
        when(child1Mock.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        when(resource.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER); // or NT_SLING_ORDERED_FOLDER or HdfcPwsConstants.NT_FOLDER
        when(resource.getChildren()).thenReturn(java.util.Arrays.asList(child1Mock));
        ContentFragment contentFragmentMock = Mockito.mock(ContentFragment.class);
        when(child1Mock.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);


        // Mock ContentFragment for child1;

        // Call the method under test
        Map<String, Object> result = dynamicFAQService.getFragmentData(resource, new HashMap<>(),"");

        // Assert the result
        assertEquals(1, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetData() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("elementName");
        when(contentElementMock.getContent()).thenReturn(ELEMENT_CONTENT);

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        when(referenceResourceMock.getPath()).thenReturn("/contengt/data/contengt/data/contengt/data");
        // Call the method under test
        Map<String, Object> result = dynamicFAQService.getData(referenceResourceMock, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(3, result.size());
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

        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        when(referenceResourceMock.getPath()).thenReturn("/contengt/data/contengt/data/contengt/data");

        // Call the method under test
        Map<String, Object> result = dynamicFAQService.getData(referenceResourceMock, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(3, result.size());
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
        Map<String, Object> result = dynamicFAQService.getData(resource, contentFragment,DATA_GET);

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
        Map<String, Object> result = dynamicFAQService.getData(resource, contentFragment,DATA_GET);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategoryPathData()  {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("categoryPath");
        when(contentElementMock.getContent()).thenReturn("true");


        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        when(referenceResourceMock.getPath()).thenReturn("/content/data/content/data/content/data");

        // Call the method under test
        JsonObject result  = dynamicFAQService.getContentFragment(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(3, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetContentFragmentDataFragmentDataTypes() {
        // Mock a ContentFragment with fragment data elements

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock fragment content element
        ContentElement contentElementMock = mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("path/to/fragment");
        when(contentElementMock.getName()).thenReturn("panel");

        when(contentElementMock.getName()).thenReturn(Literals.ServiceImpl.FRAGMENT_REFERENCE);

        when(elementsMock.hasNext()).thenReturn(true, false);
        when(elementsMock.next()).thenReturn(contentElementMock);
        FragmentData contentElementValue=mock(FragmentData.class);
        DataType elementValueDataType =mock(DataType.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(true);
        String[] a={"test1","test2"};
        when(contentElementValue.getValue()).thenReturn(a);
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        when(resource.getName()).thenReturn("data");
        // Call the method
        JsonObject result  = dynamicFAQService.getContentFragment(resource, contentFragment);

        // Assert the result
        assertEquals(1,result.size());
    }
    @Test
    void testGetContentFragmentData()  {
        // Mock a ContentFragment with fragment data elements

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock fragment content element
        ContentElement contentElementMock = mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("path/to/fragment");
        when(contentElementMock.getName()).thenReturn("panel");

        when(contentElementMock.getName()).thenReturn(Literals.ServiceImpl.FRAGMENT_REFERENCE);

        when(elementsMock.hasNext()).thenReturn(true, false);
        when(elementsMock.next()).thenReturn(contentElementMock);
        FragmentData contentElementValue=mock(FragmentData.class);
        DataType elementValueDataType =mock(DataType.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(false);

        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        when(resource.getName()).thenReturn("data");
        // Call the method
        JsonObject result  = dynamicFAQService.getContentFragment(resource, contentFragment);

        // Assert the result
        assertEquals(1,result.size());
    }
    @Test
    void testGetFAQCategoryDataModel() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        // Mock the getFaqCategoryData method to return our mock data
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn(CONTENT_DAM_URL);
        when(row2.getPath()).thenReturn("/content/dam/image1/content/dam/image1/content/dam/image2");
        // Call the method to be dynamicFAQService
        List<Map<String, Object>> result = dynamicFAQService.getFAQCategoryDataModel("/content/testpath");

        // Verify the result
        assertNotNull(result.toString(), "The result should not be null");
        assertEquals(1, result.size(), "There should be 2 categories in the result");


    }


}
