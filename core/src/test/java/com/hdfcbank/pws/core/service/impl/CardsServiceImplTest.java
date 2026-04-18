package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.*;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.CardsServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.*;
import javax.jcr.query.*;

import java.util.*;

import static com.hdfcbank.pws.core.services.impl.CardsServiceImpl.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class CardsServiceImplTest {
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
    Row row1;

    @Mock
    Row row2;

    @Mock
    Node node;


    @Mock
    private NodeIterator nodeIterator;

    @Mock
    private PropertyIterator propertyIterator;

    @Mock
    private Property property;

    @Mock
    private Node nodeData;
    @InjectMocks
    CardsServiceImpl cardsServiceImpl;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(CardsServiceImplTest.class);
    }

    @Test
    void testGetCardsCFData() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = "/example/root/path";


        List<String> fetch = new ArrayList<>();
        fetch.add("/path/to/fragment1");
        fetch.add("/path/to/fragment2");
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
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);
        // Call the method
        JsonObject result =cardsServiceImpl.getCardsCFData(cfRootPath);

        // Assert result
        JsonArray jsonArray = result.getAsJsonArray("response");
        assertEquals(2, jsonArray.size()); // Only one fragment should be added to the response

    }
    @Test
    void testGetCardsCFDataForModel() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = "/example/root/path";
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        List<String> fetch = new ArrayList<>();
        fetch.add("/path/to/fragment1");
        fetch.add("/path/to/fragment2");

        Map<String, List<Map<String, Object>>> expectedData = new HashMap<>();
        List<Map<String, Object>> fragmentData = new ArrayList<>();
        fragmentData.add(new HashMap<>()); // Mock data for fragment 1
        expectedData.put("/path/to/fragment1", fragmentData);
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
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);

        // Call the method
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getCardsCFDataForModel(cfRootPath);

        // Assert result
        assertEquals(0, result.size());

    }
    @Test
    void testGetFragmentData_FolderWithAssets() throws RepositoryException {
        JsonObject jsonObject=new JsonObject();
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
        JsonObject result = cardsServiceImpl.getFragmentData(resource,jsonObject);


        // Assert the result
        assertEquals(2,result.size());
    }
    @Test
    void testGetFragmentDataWithAsset() throws RepositoryException {
        JsonObject jsonObject=new JsonObject();
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        // Mock resource
        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        ContentFragment contentFragmentMock = Mockito.mock(ContentFragment.class);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);

        // Call the method under test
        JsonObject result = cardsServiceImpl.getFragmentData(resource,jsonObject);

        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetDataCategoryPath() throws RepositoryException {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        FragmentData fragmentData=Mockito.mock(FragmentData.class);
        when(contentElementMock.getName()).thenReturn("categoryPath");
        when(contentElementMock.getValue()).thenReturn(fragmentData);
        when(contentElementMock.getContent()).thenReturn("true");


        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        // Call the method under test
        JsonObject result  = cardsServiceImpl.getContentFragmentData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetContentFragmentDataFragmentDataTypes() throws RepositoryException {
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
        // Call the method
        JsonObject result  = cardsServiceImpl.getContentFragmentData(resource, contentFragment);

        // Assert the result
        assertEquals(1,result.size());
    }
    @Test
    void testGetContentFragmentData() throws RepositoryException {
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
        // Call the method
        JsonObject result  = cardsServiceImpl.getContentFragmentData(resource, contentFragment);

        // Assert the result
        assertEquals(1,result.size());
    }
    @Test
    void testGetContentFragmentVariation() throws RepositoryException {
        Resource resolverData=mock(Resource.class);
        // Mocking behavior
        Value value=mock(Value.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getPath()).thenReturn("/path/to/node");
        when(resourceResolver.getResource("/path/to/node/jcr:content/data")).thenReturn(resolverData);
        when(resolverData.adaptTo(Node.class)).thenReturn(nodeData);
        when(nodeData.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true, false);
        when(nodeIterator.nextNode()).thenReturn(node);
        when(node.getProperties()).thenReturn(propertyIterator);
        when(propertyIterator.hasNext()).thenReturn(true, false);
        when(propertyIterator.nextProperty()).thenReturn(property);
        when(property.getName()).thenReturn("propertyName");
        when(property.getValue()).thenReturn(value);

        // Call the method
        JsonArray result = cardsServiceImpl.getContentFragmentVariation(resource);

        // Assert result
        assertEquals(1, result.size());
    }


    @Test
     void testSpecialCharacters() {
        String input = "hello!@world";
        String expected = "hello!@world";
        assertEquals(expected, toCamelCase(input));
    }
    @Test
    void testSpaceCharacters() {
        String input = "hello world";
        String expected = "hello-world";
        assertEquals(expected, toCamelCase(input));
    }

    @Test
     void testWithOccupation() {
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("occupation", "Engineer");

        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();

        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap,Literals.ServiceImpl.OCCUPATION);

        assertTrue(result.containsKey("Engineer"));
        assertEquals(1, result.get("Engineer").size());
        assertEquals(fragmentData, result.get("Engineer").get(0));
    }
    @Test
     void testWithOccu() {
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put(Literals.ServiceImpl.OCCUPATION, "occaaaaa");

        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        fragmentDataList.add(fragmentData);
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        categoryMap.put("occaaaaa",fragmentDataList);

        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap,Literals.ServiceImpl.OCCUPATION);

        assertNotNull(result);

    }

    @Test
     void testWithCardTitle() {
        Map<String, Object> fragmentData = new HashMap<>();
        FragmentData value =mock(FragmentData.class);
        ContentElement next =mock(ContentElement.class);
        when(next.getName()).thenReturn(Literals.ServiceImpl.CARD_TITLE);
        when(value.getValue()).thenReturn("title");
        Map<String, Object> result = addIDinMap(fragmentData, value, next);

        assertTrue(result.containsKey("id"));
        assertEquals("title", result.get("id"));
    }
    @Test
     void testWithCardTitleObject() {
        JsonObject contentDataObject = new JsonObject();
        ContentElement contentElement =mock(ContentElement.class);
        when(contentElement.getName()).thenReturn(Literals.ServiceImpl.CARD_TITLE);
        when(contentElement.getContent()).thenReturn("title");
        JsonObject result = addIDinObject(contentDataObject, contentElement);

        assertTrue(result.has("id"));
        assertEquals("title", result.get("id").getAsString());
    }

    @Test
    void testGetCardsCFDataIfRootPathIsEmpty()  {
        // Mocking behavior
        String cfRootPath = null;
        List<String> fetch = new ArrayList<>();
        fetch.add("/path/to/fragment1");
        fetch.add("/path/to/fragment2");
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Call the method
        JsonObject result =cardsServiceImpl.getCardsCFData(cfRootPath);

        // Assert result

        assertEquals(1, result.size()); // Only one fragment should be added to the response

    }
    @Test
    void testGetCardsCFDataIfResourceISEmpty() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = "/example/root/path";
        List<String> fetch = new ArrayList<>();
        fetch.add("/path/to/fragment1");
        fetch.add("/path/to/fragment2");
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

        // Call the method
        JsonObject result =cardsServiceImpl.getCardsCFData(cfRootPath);

        // Assert result
        JsonArray jsonArray = result.getAsJsonArray("response");
        assertEquals(0, jsonArray.size()); // Only one fragment should be added to the response

    }
    @Test
     void testExceptionHandling()  {
        // Mocking behavior for getResourceResolver
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Mocking behavior for adaptTo
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Simulating a null root path
        String cfRootPath = null;


        // Invoking the method under test
        JsonObject result = cardsServiceImpl.getCardsCFData(cfRootPath);

        // Verify that the returned JsonObject contains the error message
        assertTrue(result.has(HdfcPwsConstants.MESSAGE));
        assertEquals("RootPath is null", result.get(HdfcPwsConstants.MESSAGE).getAsString());

    }
    @Test
    void testGetContentFragment() throws ContentFragmentException {
        Iterator elementsMock = mock(Iterator.class);
        Resource newResource=mock(Resource.class);
        // Mock a ContentFragment with fragment data elements
       List<String> fetch=new ArrayList<>();
       fetch.add("/example/root/path");
       fetch.add("/example/root/path/data");
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(newResource);
        when(newResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        when(contentFragment.getElements()).thenReturn(elementsMock);
        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("categoryPath");

        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        FragmentData value=mock(FragmentData.class);
        value.setValue("data");
        when(contentElementMock.getValue()).thenReturn(value);
        when(value.getValue()).thenReturn("data");
        // Call the method
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getDataFromContentFregment(fetch);

        // Assert the result
        assertEquals(0,result.size());

    }
    @Test
    void testGetCardsCFDataForModelInRootPath()  {
        // Mocking behavior
        String cfRootPath = null;

        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Call the method
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getCardsCFDataForModel(cfRootPath);

        // Assert result
        assertEquals(0, result.size());

    }

    @Test
    void testResponsArrayWithStringArray() {
        // Create sample data
        JsonObject contentDataObject = new JsonObject();
        FragmentData fragmentData =mock(FragmentData.class);
        ContentElement contentElement = mock(ContentElement.class);
        when(fragmentData.getValue()).thenReturn(new String[]{"apple/banana", "orange/kiwi"});
        when(contentElement.getName()).thenReturn("data");
        // Call the method
        String result =responsArray(contentDataObject, fragmentData, contentElement);

        // Verify the result
        assertEquals("", result); // Assuming the method always returns an empty string
    }
    @Test
     void testCreateList() {
        // Create test data
        FragmentData value = mock(FragmentData.class);
        ContentElement next =mock(ContentElement.class);
        when(value.getValue()).thenReturn(new String[]{"item1", "item2", "item3"});
        when(next.getName()).thenReturn(Literals.SlingModelService.PRIMARY_CARD_CATEGORY);
        Map<String, Object> fragmentData = new HashMap<>();
        List<String> primaryCardCategoryList = new ArrayList<>();
        List<String> secondaryCardCategoryList = new ArrayList<>();

        // Call the method
        String result =createList(value, next, fragmentData, primaryCardCategoryList, secondaryCardCategoryList);

        // Assert the result
        assertEquals("", result);
       }
    @Test
     void testSecondaryCardCreateList() {
        // Create test data
        FragmentData value = mock(FragmentData.class);
        ContentElement next =mock(ContentElement.class);
        when(value.getValue()).thenReturn(new String[]{"item1", "item2", "item3"});
        when(next.getName()).thenReturn(Literals.SlingModelService.SECONDARY_CARD_CATEGORY);
        Map<String, Object> fragmentData = new HashMap<>();
        List<String> primaryCardCategoryList = new ArrayList<>();
        List<String> secondaryCardCategoryList = new ArrayList<>();

        // Call the method
        String result =createList(value, next, fragmentData, primaryCardCategoryList, secondaryCardCategoryList);

        // Assert the result
        assertEquals("", result);
    }
    @Test
     void testCategoriesDataList() {
        // Create test data
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("value1", Arrays.asList("category1", "category2"));
        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        String value = "value1";

        // Call the method
        Map<String, List<Map<String, Object>>> result = categoriesDataList(fragmentData, categoryMap, value);

        // Assert the result
        assertFalse(result.isEmpty()); // Ensure the result is not empty
        assertTrue(result.containsKey("category1")); // Check if "category1" key is present in categoryMap
        assertTrue(result.containsKey("category2")); // Check if "category2" key is present in categoryMap
        assertEquals(1, result.get("category1").size()); // Ensure fragmentData is added to the list under "category1"
        assertEquals(1, result.get("category2").size()); // Ensure fragmentData is added to the list under "category2"
    }
    @Test
     void testCategoryMapDataList() {
        // Create test data
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("value1", Arrays.asList("category1", "category2"));
        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        Map<String,Object> dummyText=new LinkedHashMap<>();
        dummyText.put("data","data1");
        List<Map<String, Object>> dummyList=new LinkedList<>();
        dummyList.add(dummyText);
        categoryMap.put("category1",dummyList);
        String value = "value1";

        // Call the method
        Map<String, List<Map<String, Object>>> result = categoriesDataList(fragmentData, categoryMap, value);

        // Assert the result
        assertFalse(result.isEmpty()); // Ensure the result is not empty
        assertTrue(result.containsKey("category1")); // Check if "category1" key is present in categoryMap
        assertTrue(result.containsKey("category2")); // Check if "category2" key is present in categoryMap
        assertEquals(2, result.get("category1").size()); // Ensure fragmentData is added to the list under "category1"
        assertEquals(1, result.get("category2").size()); // Ensure fragmentData is added to the list under "category2"
    }
    @Test
     void testGetPrimerCardsCategory_NullRootPath() {
        // Mock behavior of getResourceResolver()
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Call the method with null cfRootPath
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getPrimerCardsCategory(null);

        // Assert the result
        assertTrue(result.isEmpty()); // Ensure the result is empty
        // You may want to further assert on the content of cfObject or other behavior based on the actual implementation
    }
    @Test
     void testCategoriesDataListEmpty() {
        // Create test data
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("value1", Arrays.asList("category1", "category2"));
        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        String value = "value12";

        // Call the method
        Map<String, List<Map<String, Object>>> result = categoriesDataList(fragmentData, categoryMap, value);

        // Assert the result
        assertTrue(result.isEmpty()); // Ensure the result is not empty
    }

    @Test
     void testGetPrimerCardsCategory_ValidRootPath() throws RepositoryException {
        // Mock behavior of getResourceResolver()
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
        when(row2.getPath()).thenReturn("/content/dam/image2");// Mock behavior of executeQuery() and fetchAssetList() if needed

        // Mock behavior of getDataFromContentFregmentResponse()
        Map<String, List<Map<String, Object>>> expectedResponse = new LinkedHashMap<>();

        // Add expected data to expectedResponse if needed

        // Call the method with a valid cfRootPath
        Map<String, List<Map<String, Object>>> result =cardsServiceImpl.getPrimerCardsCategory("validRootPath");

        // Assert the result
        assertEquals(expectedResponse, result); // Ensure the result matches the expected response
        // You may want to further assert on the behavior based on the actual implementation
    }
    @Test
     void testGetDataFromContentFregmentResponse() {
        // Mock behavior of getResourceResolver()
        ResourceResolver resourceResolver = mock(ResourceResolver.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of getResource()
        Resource fragmentReferenceResource = mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(fragmentReferenceResource);

        // Mock behavior of adaptTo()
        ContentFragment contentFragment = mock(ContentFragment.class);
        when(fragmentReferenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);

        // Mock behavior of getElements()
        ContentElement element1 = mock(ContentElement.class);
        ContentElement element2 = mock(ContentElement.class);
        Iterator<ContentElement> elementsIterator = Arrays.asList(element1, element2).iterator();
        when(contentFragment.getElements()).thenReturn(elementsIterator);

        // Mock behavior of getValue() for element1 and element2
        FragmentData value1 = mock(FragmentData.class);
        FragmentData value2 = mock(FragmentData.class);
        when(element1.getValue()).thenReturn(value1);
        when(element2.getValue()).thenReturn(value2);
        when(value1.getValue()).thenReturn("data1");
        when(element1.getName()).thenReturn("data");

        // Mock behavior of categoriesDataList() method if needed

        // Call the method
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getDataFromContentFregmentResponse(Arrays.asList("resourcePath1", "resourcePath2"));

        // Assert the result
        assertNotNull(result); // Ensure result is not null
        // Add more assertions as needed based on the expected behavior
    }
    @Test
    void testGetCardsCFDataException() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = "/example/root/path";


        List<String> fetch = new ArrayList<>();
        fetch.add("/path/to/fragment1");
        fetch.add("/path/to/fragment2");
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
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        // Call the method
        JsonObject result =cardsServiceImpl.getCardsCFData(cfRootPath);

        // Assert result
        JsonArray jsonArray = result.getAsJsonArray("response");
        assertEquals(0, jsonArray.size()); // Only one fragment should be added to the response

    }
}
