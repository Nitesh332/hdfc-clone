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
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class CardsServiceImplTest {
     static String CATEGORY_1="category1";
     static String CATEGORY="category2";
     static String VALUE_1="value1";
     static String TITLE="title";
     static String ENGINEER="Engineer";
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


        List<String>    fetch = new ArrayList<>();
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
        assertEquals(1, result.size());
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
        assertEquals(2, result.size());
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
        assertEquals(2,result.size());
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
        assertEquals(2,result.size());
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
        fragmentData.put("occupation", ENGINEER);

        List<Map<String, Object>> fragmentList = new ArrayList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();

        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentList, categoryMap,Literals.ServiceImpl.OCCUPATION);

        assertTrue(result.containsKey(ENGINEER));
        assertEquals(1, result.get(ENGINEER).size());
        assertEquals(fragmentData, result.get(ENGINEER).get(0));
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
        when(value.getValue()).thenReturn(TITLE);
        Map<String, Object> result = addIDinMap(fragmentData, value, next);

        assertTrue(result.containsKey("id"));
        assertEquals(TITLE, result.get("id"));
    }
    @Test
     void testWithCardTitleObject() {
        JsonObject contentDataObject = new JsonObject();
        ContentElement contentElement =mock(ContentElement.class);
        when(contentElement.getName()).thenReturn(Literals.ServiceImpl.CARD_TITLE);
        when(contentElement.getContent()).thenReturn(TITLE);
        JsonObject result = addIDinObject(contentDataObject, contentElement);

        assertTrue(result.has("id"));
        assertEquals(TITLE, result.get("id").getAsString());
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
        List<String> benefitListList = new ArrayList<>();
        // Call the method
        String result =createList(value, next, fragmentData, primaryCardCategoryList, secondaryCardCategoryList,benefitListList);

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
        List<String> benefitListList = new ArrayList<>();
        // Call the method
        String result =createList(value, next, fragmentData, primaryCardCategoryList, secondaryCardCategoryList,benefitListList);

        // Assert the result
        assertEquals("", result);
    }
    @Test
     void testCategoriesDataList() {
        // Create test data
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put(VALUE_1, Arrays.asList(CATEGORY_1, CATEGORY));
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        String value = VALUE_1;

        // Call the method
        Map<String, List<Map<String, Object>>> result = categoriesDataList(fragmentData, categoryMap, value);

        // Assert the result
        assertFalse(result.isEmpty()); // Ensure the result is not empty
        assertTrue(result.containsKey(CATEGORY_1)); // Check if CATEGORY_1 key is present in categoryMap
        assertTrue(result.containsKey(CATEGORY)); // Check if CATEGORY key is present in categoryMap
        assertEquals(1, result.get(CATEGORY_1).size()); // Ensure fragmentData is added to the list under CATEGORY_1
        assertEquals(1, result.get(CATEGORY).size()); // Ensure fragmentData is added to the list under CATEGORY
    }
    @Test
     void testCategoryMapDataList() {
        // Create test data
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put(VALUE_1, Arrays.asList(CATEGORY_1, CATEGORY));

        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        Map<String,Object> dummyText=new LinkedHashMap<>();
        dummyText.put("data","data1");
        List<Map<String, Object>> dummyList=new LinkedList<>();
        dummyList.add(dummyText);
        categoryMap.put(CATEGORY_1,dummyList);
        String value = VALUE_1;

        // Call the method
        Map<String, List<Map<String, Object>>> result = categoriesDataList(fragmentData, categoryMap, value);

        // Assert the result
        assertFalse(result.isEmpty()); // Ensure the result is not empty
        assertTrue(result.containsKey(CATEGORY_1)); // Check if CATEGORY_1 key is present in categoryMap
        assertTrue(result.containsKey(CATEGORY)); // Check if CATEGORY key is present in categoryMap
        assertEquals(2, result.get(CATEGORY_1).size()); // Ensure fragmentData is added to the list under CATEGORY_1
        assertEquals(1, result.get(CATEGORY).size()); // Ensure fragmentData is added to the list under CATEGORY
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
        fragmentData.put(VALUE_1, Arrays.asList(CATEGORY_1, CATEGORY));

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
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getDataFromContentFregment(Arrays.asList("resourcePath1", "resourcePath2"));

        // Assert the result
        assertNotNull(result); // Ensure result is not null
        // Add more assertions as needed based on the expected behavior
    }
    @Test
     void testGetCardsCFListingData_ValidPathWithResources()  {
        // Setup
        String cfRootPath = "/content/dam/cards-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        // Mock resource resolution
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);
        when(mockResolver.isLive()).thenReturn(true);
        // Mock fragment elements
        ContentElement mockElement = mock(ContentElement.class);
        FragmentData mockFragmentData = mock(FragmentData.class);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement).iterator());
        when(mockElement.getValue()).thenReturn(mockFragmentData);
        when(mockFragmentData.getValue()).thenReturn(new String[]{"/content/dam/card1", "/content/dam/card2"});

        // Mock child resources
        Resource mockCard1 = mock(Resource.class);
        Resource mockCard2 = mock(Resource.class);
        when(mockResolver.getResource("/content/dam/card1")).thenReturn(mockCard1);
        when(mockResolver.getResource("/content/dam/card2")).thenReturn(mockCard2);
        when(mockCard1.getResourceType()).thenReturn("test");
        when(mockCard2.getResourceType()).thenReturn("data");
        // Mock getFragmentData responses
        JsonObject card1Json = new JsonObject();
        card1Json.addProperty("title", "Card 1");
        JsonObject card2Json = new JsonObject();
        card2Json.addProperty("title", "Card 2");
        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(cfRootPath);

        // Verify
        assertNotNull(result);
        JsonArray responseArray = result.getAsJsonArray("response");
        assertEquals(2, responseArray.size());
        verify(mockResolver).close();
    }
    @Test
     void testGetCardsCFListingData_NullPath() {
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        // Mock resource resolution
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(null);

        // Verify
        assertNotNull(result);
        assertEquals("RootPath is null", result.get("message").getAsString());
    }
    @Test
     void testGetCardsCFListingData_ResourceNotFound() {
        // Setup
        String cfRootPath = "/content/dam/nonexistent";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(null);

        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals(0, result.getAsJsonArray("response").size());
        verify(mockResolver).close();
    }
    @Test
     void testGetCardsCFListingData_NotContentFragment() {
        // Setup
        String cfRootPath = "/content/dam/regular-resource";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(null);

        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals(0, result.getAsJsonArray("response").size());
        verify(mockResolver).close();
    }
    @Test
     void testGetCardsCFListingData_InvalidPathInFragment() {
        // Setup
        String cfRootPath = "/content/dam/cards-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock fragment with invalid path
        ContentElement mockElement = mock(ContentElement.class);
        FragmentData mockFragmentData = mock(FragmentData.class);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement).iterator());
        when(mockElement.getValue()).thenReturn(mockFragmentData);
        when(mockFragmentData.getValue()).thenReturn(new String[]{"/content/dam/invalid-path"});

        when(mockResolver.getResource("/content/dam/invalid-path")).thenReturn(null);

        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals("Provided path doesn't exist in the repo.", result.get("message").getAsString());
        verify(mockResolver).close();
    }
    @Test
     void testGetCardsCFListingData_NonStringArrayValues() {
        // Setup
        String cfRootPath = "/content/dam/mixed-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock element with non-string array value
        ContentElement mockElement = mock(ContentElement.class);
        FragmentData mockFragmentData = mock(FragmentData.class);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement).iterator());
        when(mockElement.getValue()).thenReturn(mockFragmentData);
        when(mockFragmentData.getValue()).thenReturn(new Integer[]{1, 2, 3}); // Not String[]

        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(cfRootPath);

        // Verify
        assertNotNull(result);
        verify(mockResolver).close();
    }
    @Test
     void testGetCardsCFListingData_EmptyFragmentData() {
        // Setup
        String cfRootPath = "/content/dam/empty-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock empty fragment
        when(mockFragment.getElements()).thenReturn(Collections.emptyIterator());

        // Execute
        JsonObject result = cardsServiceImpl.getCardsCFListingData(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals(0, result.getAsJsonArray("response").size());
        verify(mockResolver).close();
    }
    @Test
     void testGetCardsCFListingForModel_ValidPathWithResources() {
        // Setup
        String cfRootPath = "/content/dam/cards-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        Session mockSession = mock(Session.class);
        when(mockSession.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        // Mock resource resolution
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock fragment elements
        ContentElement mockElement = mock(ContentElement.class);
        FragmentData mockFragmentData = mock(FragmentData.class);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement).iterator());
        when(mockElement.getValue()).thenReturn(mockFragmentData);
        when(mockFragmentData.getValue()).thenReturn(new String[]{"/content/dam/card1", "/content/dam/card2"});


        // Execute
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getCardsCFListingForModel(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals(0, result.size());

    }
    @Test
     void testGetCategoryListing_ValidPathWithResources() {
        // Setup
        String cfRootPath = "/content/dam/categories-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        when(mockSession.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        // Mock resource resolution
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock fragment elements
        ContentElement mockElement = mock(ContentElement.class);
        FragmentData mockFragmentData = mock(FragmentData.class);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement).iterator());
        when(mockElement.getValue()).thenReturn(mockFragmentData);
        when(mockFragmentData.getValue()).thenReturn(new String[]{"/content/dam/category1", "/content/dam/category2"});

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getCategoryListing(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals(0, result.size());
    }
    @Test
    void testGetCategoryListing_NullPath() {
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getCategoryListing(null);

        // Verify
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }
    @Test
    void testGetCategoryListing_ResourceNotFound() {
        // Setup
        String cfRootPath = "/content/dam/nonexistent";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(null);

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getCategoryListing(cfRootPath);

        // Verify
        assertNotNull(result);
        assertTrue(result.isEmpty());
        verify(mockResolver).close();
    }
    @Test
    void testGetCategoryListing_EmptyFragmentData() {
        // Setup
        String cfRootPath = "/content/dam/empty-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock empty fragment
        when(mockFragment.getElements()).thenReturn(Collections.emptyIterator());

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getCategoryListing(cfRootPath);

        // Verify
        assertNotNull(result);
        assertTrue(result.isEmpty());
        verify(mockResolver).close();
    }
    @Test
    void testGetCategoryListing_ExceptionHandling() {
        // Setup
        String cfRootPath = "/content/dam/categories-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(cfRootPath)).thenThrow(new RuntimeException("Test exception"));

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getCategoryListing(cfRootPath);

        // Verify
        assertNotNull(result);
        assertTrue(result.isEmpty());
        verify(mockResolver).close();
    }
    @Test
    void testGetCategory_ValidPathWithResources() throws RepositoryException {
        // Mock dependencies
        QueryResult queryResult = mock(QueryResult.class);
        // Setup
        String cfRootPath = "/content/dam/categories";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockResolver.isLive()).thenReturn(true);
        when(mockSession.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("/content/dam/cat1");
        when(row2.getPath()).thenReturn("/content/dam/cat2");

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getCategory(cfRootPath);

        // Verify
        assertNotNull(result);
        assertEquals(0, result.size());
    }
    @Test
    void testGetDataFromContentFragmentResponse_ValidFragmentWithElements() {
        // Setup
        List<String> fetch = Arrays.asList("/content/dam/fragment1");
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);
        ContentElement mockElement1 = mock(ContentElement.class);
        ContentElement mockElement2 = mock(ContentElement.class);
        FragmentData mockData1 = mock(FragmentData.class);
        FragmentData mockData2 = mock(FragmentData.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(anyString())).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement1, mockElement2).iterator());

        // Mock first element
        when(mockElement1.getName()).thenReturn("title");
        when(mockElement1.getValue()).thenReturn(mockData1);
        when(mockData1.getValue()).thenReturn("Premium Card");

        // Mock second element
        when(mockElement2.getName()).thenReturn("categoryType");
        when(mockElement2.getValue()).thenReturn(mockData2);
        when(mockData2.getValue()).thenReturn("primary");

        // Execute
        Map<String, List<Map<String, Object>>> result = cardsServiceImpl.getDataFromContentFregmentResponse(fetch);

        // Verify
        assertNotNull(result);
    }
    @Test
    void testGetDataFromContentData_SingleValidFragment() {
        // Setup
        List<String> fetch = Arrays.asList("/content/dam/fragment1");
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);
        ContentElement mockElement = mock(ContentElement.class);
        FragmentData mockData = mock(FragmentData.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(fetch.get(0))).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);
        when(mockFragment.getElements()).thenReturn(Arrays.asList(mockElement).iterator());

        // Mock element data
        when(mockElement.getName()).thenReturn("title");
        when(mockElement.getValue()).thenReturn(mockData);
        when(mockData.getValue()).thenReturn("Premium Card");

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getDataFromContentData(fetch);

        // Verify
        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals("Premium Card", result.get(0).get("title"));
        assertEquals("true", result.get(0).get("disableCompare"));
    }
    @Test
    void testGetDataFromContentData_EmptyInputList() {

        List<Map<String, Object>> result = cardsServiceImpl.getDataFromContentData(Collections.emptyList());

        // Verify
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }
    @Test
    void testGetDataFromContentData_ResourceNotFound() {
        // Setup
        List<String> fetch = Arrays.asList("/content/dam/nonexistent");
        ResourceResolver mockResolver = mock(ResourceResolver.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(anyString())).thenReturn(null);

        // Execute
        List<Map<String, Object>> result = cardsServiceImpl.getDataFromContentData(fetch);

        // Verify
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }
}
