package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.BlogsServiceImpl;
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
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class BlogsServiceImplTest {
    @InjectMocks
    BlogsServiceImpl blogsService;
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
    FragmentData fragmentData;

    @Mock
    DataType dataType;


    @Test
    void testGetContentFragmentDataFragmentDataTypes()  {
        // Mock a ContentFragment with fragment data elements

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock fragment content element
        ContentElement contentElementMock = mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("path/to/fragment");
        when(contentElementMock.getName()).thenReturn("panel");

        when(contentElementMock.getName()).thenReturn("data");

        when(elementsMock.hasNext()).thenReturn(true, false);
        when(elementsMock.next()).thenReturn(contentElementMock);

        // Call the method
        Map<String, Object> result = blogsService.getCFData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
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

        when(contentElementMock.getName()).thenReturn("data");

        when(elementsMock.hasNext()).thenReturn(true, false);
        when(elementsMock.next()).thenReturn(contentElementMock);

        // Call the method
        Map<String, Object> result = blogsService.getCFData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
    }

    @Test
    void testGetDataCategoryPath() {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        FragmentData fragmentData = Mockito.mock(FragmentData.class);
        when(contentElementMock.getName()).thenReturn("categoryPath");
        when(contentElementMock.getContent()).thenReturn("true");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        // Call the method under test
        Map<String, Object> result = blogsService.getCFData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategoryPath_image() {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        FragmentData fragmentData = Mockito.mock(FragmentData.class);
        when(contentElementMock.getName()).thenReturn("Image");
        when(contentElementMock.getContent()).thenReturn("data/test/data1");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        // Call the method under test
        Map<String, Object> result = blogsService.getCFData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategoryPath_DateTime() {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        FragmentData fragmentData = Mockito.mock(FragmentData.class);
        when(contentElementMock.getName()).thenReturn("dateAndTime");
        when(contentElementMock.getContent()).thenReturn("2024-06-24T12:01:43.844+05:30");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        // Call the method under test
        Map<String, Object> result = blogsService.getCFData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategorySubCategoryPath() {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        FragmentData fragmentData = Mockito.mock(FragmentData.class);
        when(contentElementMock.getName()).thenReturn("subCategory");
        when(contentElementMock.getContent()).thenReturn("true");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        // Call the method under test
        Map<String, Object> result = blogsService.getCFData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }

    @Test
    void testGetDataCategorySubCategorySplitPath() {
        // Mock content fragment

        Iterator elementsMock = mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        FragmentData fragmentData = Mockito.mock(FragmentData.class);
        when(contentElementMock.getName()).thenReturn("subCategory");
        when(contentElementMock.getContent()).thenReturn("true\nfalse");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        // Call the method under test
        Map<String, Object> result = blogsService.getCFData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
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
        Map<String, Object> result = blogsService.getFragmentData(resource, new HashMap<>());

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
        Map<String, Object> result = blogsService.getFragmentData(resource, new HashMap<>());

        // Assert the result
        assertEquals(1, result.size());
        // Add assertions specific to the data returned from getData method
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
        Map<String, Object> result = blogsService.getFragmentData(resource, new HashMap<>());


        // Assert the result
        assertEquals(2, result.size());
    }
    @Test
    void testGetFragmentDataFolderWithAssets() {

        // Create mock resources for children
        Resource child1Mock = mock(Resource.class);
        Resource child2Mock = mock(Resource.class);
        when(resource.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        when(resource.getChildren()).thenReturn(Arrays.asList(child1Mock, child2Mock));

        // Mock child resource types
        when(child1Mock.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        when(child2Mock.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_ORDERED_FOLDER);

        // Mock adaptTo method for children

        when(child1Mock.getName()).thenReturn("text");
        when(child2Mock.getName()).thenReturn("text1");
        // Call the method
        Map<String, Object> result = blogsService.getFragmentData(resource, new HashMap<>());


        // Assert the result
        assertEquals(2, result.size());
    }
    @Test
    void testGetFragmentData_NTFolder() {

        // Create mock resources for children
        Resource child1Mock = mock(Resource.class);
        Resource child2Mock = mock(Resource.class);
        when(resource.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        when(resource.getChildren()).thenReturn(Arrays.asList(child1Mock, child2Mock));

        // Mock child resource types
        when(child1Mock.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        when(child2Mock.getResourceType()).thenReturn(JcrConstants.NT_FOLDER);

        // Mock adaptTo method for children

        when(child1Mock.getName()).thenReturn("text");
        when(child2Mock.getName()).thenReturn("text1");
        // Call the method
        Map<String, Object> result = blogsService.getFragmentData(resource, new HashMap<>());


        // Assert the result
        assertEquals(2, result.size());
    }

    @Test
    void testGetBlogsCFData_existingPath() throws Exception {
        // Arrange
        String rootPath = "/content/blog";
        String fragmentDataKey = "fragmentDataKey";
        Object fragmentDataValue = "fragmentDataValue";

        // Mock resourceHelper behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(rootPath)).thenReturn(true);
        when(resourceResolver.getResource(rootPath)).thenReturn(resource);

        // Mock behavior of getFragmentData method
        Map<String, Object> fragmentData = new LinkedHashMap<>();
        fragmentData.put(fragmentDataKey, fragmentDataValue);
        when(resource.getResourceType()).thenReturn("data");

        // Act
        List<Map<String, Object>> result = blogsService.getBlogsCFData(rootPath);

        // Assert
        assertEquals(1, result.size());

    }

    @Test
    void testGetBlogsCFData_nonExistingPath() throws Exception {
        // Arrange
        String rootPath = "/content/nonexistent";

        // Mock resourceHelper behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(rootPath)).thenReturn(false);

        // Act
        List<Map<String, Object>> result = blogsService.getBlogsCFData(rootPath);

        // Assert
        assertEquals(0, result.size());

        // Verify interactions
        verify(resourceHelper).getResourceResolver();
        verify(resourceResolver).adaptTo(Session.class);
        verify(session).itemExists(rootPath);
        verifyNoMoreInteractions(resourceResolver, session);
    }

    @Test
    void testGetBlogsCFData_ResourceNull() throws Exception {
        // Arrange
        String rootPath = "/content/nonexistent";

        // Mock resourceHelper behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(rootPath)).thenReturn(true);

        // Act
        List<Map<String, Object>> result = blogsService.getBlogsCFData(rootPath);

        // Assert
        assertEquals(0, result.size());

    }

    @Test
    void testGetBlogsCFData_Exception() throws Exception {
        // Arrange
        String rootPath = "/content/blog";
        String fragmentDataKey = "fragmentDataKey";
        Object fragmentDataValue = "fragmentDataValue";

        // Mock resourceHelper behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(rootPath)).thenReturn(true);
        when(resourceResolver.getResource(rootPath)).thenReturn(resource);

        // Mock behavior of getFragmentData method
        Map<String, Object> fragmentData = new LinkedHashMap<>();
        fragmentData.put(fragmentDataKey, fragmentDataValue);


        // Act
        List<Map<String, Object>> result = blogsService.getBlogsCFData(rootPath);

        // Assert
        assertEquals(0, result.size());

    }

    @Test
    void testGetCardsCFData() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = "/example/root/path";
        List<String> category = new ArrayList<>();
        category.add("hdfc-bank-pws:blogs/category/cards");
        List<String> subCategory = new ArrayList<>();
        subCategory.add("hdfc-bank-pws:blogs/tagging/top");
        subCategory.add("hdfc-bank-pws:blogs/category/cards/commercial-credit-card");
        List<String> tags = new ArrayList<>();
        tags.add("hdfc-bank-pws:blogs/tagging/top-trending");
        tags.add("hdfc-bank-pws:blogs/tagging/top");
        List<String> type = new ArrayList<>();
        type.add("hdfc-bank-pws:blogs/tagging/infographic");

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
        List<Map<String, Object>> result = blogsService.getBlogsFolderData(cfRootPath, category, subCategory, type, tags);

        // Assert result
        assertEquals(2, result.size()); // Only one fragment should be added to the response

    }

    @Test
    void testGetCardsCFData_null() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = null;
        List<String> category = new ArrayList<>();
        category.add("hdfc-bank-pws:blogs/category/cards");
        List<String> subCategory = new ArrayList<>();
        subCategory.add("hdfc-bank-pws:blogs/tagging/top");
        subCategory.add("hdfc-bank-pws:blogs/category/cards/commercial-credit-card");
        List<String> tags = new ArrayList<>();
        tags.add("hdfc-bank-pws:blogs/tagging/top-trending");
        tags.add("hdfc-bank-pws:blogs/tagging/top");
        List<String> type = new ArrayList<>();
        type.add("hdfc-bank-pws:blogs/tagging/infographic");
        List<String> fetch = new ArrayList<>();
        fetch.add("/path/to/fragment1");
        fetch.add("/path/to/fragment2");
        QueryResult queryResult = mock(QueryResult.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        // Call the method
        List<Map<String, Object>> result = blogsService.getBlogsFolderData(cfRootPath, category, subCategory, type, tags);

        // Assert result
        assertEquals(1, result.size()); // Only one fragment should be added to the response

    }

    @Test
    void testGetCardsCFData_ResorceNull() throws RepositoryException {
        // Mocking behavior
        String cfRootPath = "/example/root/path";
        List<String> category = new ArrayList<>();
        category.add("hdfc-bank-pws:blogs/category/cards");
        List<String> subCategory = new ArrayList<>();
        subCategory.add("hdfc-bank-pws:blogs/tagging/top");
        subCategory.add("hdfc-bank-pws:blogs/category/cards/commercial-credit-card");
        List<String> tags = new ArrayList<>();
        tags.add("hdfc-bank-pws:blogs/tagging/top-trending");
        tags.add("hdfc-bank-pws:blogs/tagging/top");
        List<String> type = new ArrayList<>();
        type.add("hdfc-bank-pws:blogs/tagging/infographic");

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

        // Call the method
        List<Map<String, Object>> result = blogsService.getBlogsFolderData(cfRootPath, category, subCategory, type, tags);

        // Assert result
        assertEquals(0, result.size()); // Only one fragment should be added to the response

    }

    @Test
    void testGetCategory() throws RepositoryException {
        // Mocked cqTagPath
        String cqTagPath = "/content/tags";
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);

        // Mock behavior for node and nodeIterator
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);

        // Mock behavior for nodeIterator and its nodes
        Node categoryNode1 = mock(Node.class);
        when(categoryNode1.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(categoryNode1.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("Category 1");

        Node categoryNode2 = mock(Node.class);
        when(categoryNode2.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(categoryNode2.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("Category 2");

        when(nodeIterator.hasNext()).thenReturn(true, true, false);
        when(nodeIterator.nextNode()).thenReturn(categoryNode1, categoryNode2);
        when(categoryNode1.hasNodes()).thenReturn(true);
        NodeIterator nodeIterator1=mock(NodeIterator.class);
        when(categoryNode1.getNodes()).thenReturn(nodeIterator1);
        Node subCategoryNode1 = mock(Node.class);
        when(subCategoryNode1.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(subCategoryNode1.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("Subcategory 1");

        Node subCategoryNode2 = mock(Node.class);
        when(subCategoryNode2.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(subCategoryNode2.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("Subcategory 2");

        NodeIterator subNodeIterator = mock(NodeIterator.class);
        when(categoryNode1.getNodes()).thenReturn(subNodeIterator);
        when(subNodeIterator.hasNext()).thenReturn(true, true, false);
        when(subNodeIterator.nextNode()).thenReturn(subCategoryNode1, subCategoryNode2);
        // Call the method under test
        Map<String, Object> result = blogsService.getCategory(cqTagPath);

        // Verify the result
        assertEquals(3, result.size());
    }
    @Test
    void testGetCategoryException() {
        // Mocked cqTagPath
        String cqTagPath = "/content/tags";
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Call the method under test
        Map<String, Object> result = blogsService.getCategory(cqTagPath);

        // Verify the result
        assertEquals(0, result.size());
    }
    @Test
    void testGetReletedCFData_ValidRootPathsExist() throws RepositoryException {
        // Mock dependencies or setup necessary for testing
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        Resource mockResource = mock(Resource.class);

        // Define your test data
        List<String> rootPaths = Arrays.asList("/content/path1", "/content/path2");

        // Mock behavior of resourceResolver.getResource() and session.itemExists()
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockSession.itemExists(anyString())).thenReturn(true);
        when(mockResolver.getResource(anyString())).thenReturn(mockResource);
        when(mockResource.getResourceType()).thenReturn("data");
        // Call the method under test
        List<Map<String, Object>> result = blogsService.getReletedCFData(rootPaths);

        // Assert the result
        assertEquals(2, result.size()); // Assuming there are two valid paths
        // Add more assertions based on the expected behavior
    }
    @Test
    void testGetReletedCFData() throws RepositoryException {
        // Mock dependencies or setup necessary for testing
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        Resource mockResource = mock(Resource.class);

        // Define your test data
        List<String> rootPaths = Arrays.asList("/content/path1", "/content/path2");

        // Mock behavior of resourceResolver.getResource() and session.itemExists()
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockSession.itemExists(anyString())).thenReturn(true);
//        when(mockResolver.getResource(anyString())).thenReturn(mockResource);
//
        // Call the method under test
        List<Map<String, Object>> result = blogsService.getReletedCFData(rootPaths);

        // Assert the result
        assertEquals(0, result.size()); // Assuming there are two valid paths
        // Add more assertions based on the expected behavior
    }
    @Test
    void testGetReletedCFData_response() throws RepositoryException {
        // Mock dependencies or setup necessary for testing
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        Resource mockResource = mock(Resource.class);

        // Define your test data
        List<String> rootPaths = Arrays.asList("/content/path1", "/content/path2");

        // Mock behavior of resourceResolver.getResource() and session.itemExists()
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        // Call the method under test
        List<Map<String, Object>> result = blogsService.getReletedCFData(rootPaths);

        // Assert the result
        assertEquals(0, result.size()); // Assuming there are two valid paths
        // Add more assertions based on the expected behavior
    }
    @Test
    void testGetReletedCFData_Exception() throws RepositoryException {
        // Mock dependencies or setup necessary for testing
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        Resource mockResource = mock(Resource.class);

        // Define your test data
        List<String> rootPaths = Arrays.asList("/content/path1", "/content/path2");

        // Mock behavior of resourceResolver.getResource() and session.itemExists()
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);

        // Call the method under test
        List<Map<String, Object>> result = blogsService.getReletedCFData(rootPaths);

        // Assert the result
        assertEquals(0, result.size()); // Assuming there are two valid paths
        // Add more assertions based on the expected behavior
    }
    @Test
    void testGetCFData() {
        // Mock necessary objects
        Resource resource = Mockito.mock(Resource.class);
        // Mock ContentFragment and its elements
        ContentFragment contentFragment = Mockito.mock(ContentFragment.class);
        Iterator<ContentElement> elementsIterator = Mockito.mock(Iterator.class);
        Mockito.when(contentFragment.getElements()).thenReturn(elementsIterator);

        // Mock ContentElement
        ContentElement contentElement = Mockito.mock(ContentElement.class);
        Mockito.when(contentElement.getName()).thenReturn(Literals.ServiceImpl.FRAGMENT_REFERENCE);
        Mockito.when(contentElement.getContent()).thenReturn("Sample Title");
        Mockito.when(elementsIterator.hasNext()).thenReturn(true, false);
        Mockito.when(elementsIterator.next()).thenReturn(contentElement);
        when(contentElement.getValue()).thenReturn(fragmentData);
        when(fragmentData.getDataType()).thenReturn(dataType);
        when(dataType.isMultiValue()).thenReturn(true);
        when(fragmentData.getValue()).thenReturn(new String[]{"value1", "value2"});
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource=Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);

        // Call the method under test

        Map<String, Object> result = blogsService.getCFData(resource, contentFragment);

        // Assertions
        assertEquals(1, result.size()); // Adjust based on expected behavior
    }
    @Test
    void testGetCFData_getContent() {
        // Mock necessary objects
        Resource resource = Mockito.mock(Resource.class);
        // Mock ContentFragment and its elements
        ContentFragment contentFragment = Mockito.mock(ContentFragment.class);
        Iterator<ContentElement> elementsIterator = Mockito.mock(Iterator.class);
        Mockito.when(contentFragment.getElements()).thenReturn(elementsIterator);

        // Mock ContentElement
        ContentElement contentElement = Mockito.mock(ContentElement.class);
        Mockito.when(contentElement.getName()).thenReturn(Literals.ServiceImpl.FRAGMENT_REFERENCE);
        Mockito.when(contentElement.getContent()).thenReturn("Sample Title");
        Mockito.when(elementsIterator.hasNext()).thenReturn(true, false);
        Mockito.when(elementsIterator.next()).thenReturn(contentElement);
        when(contentElement.getValue()).thenReturn(fragmentData);
        when(fragmentData.getDataType()).thenReturn(dataType);
        when(dataType.isMultiValue()).thenReturn(false);
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource=Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);

        // Call the method under test

        Map<String, Object> result = blogsService.getCFData(resource, contentFragment);

        // Assertions
        assertEquals(1, result.size()); // Adjust based on expected behavior
    }
}
