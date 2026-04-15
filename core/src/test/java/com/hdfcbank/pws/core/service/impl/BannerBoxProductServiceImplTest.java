package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.*;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.BannerBoxProductServiceImpl;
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

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class BannerBoxProductServiceImplTest {
    public static String YOUR_NON_NULL_OR_EMPTY_ROOT_PATH="yourNonNullOrEmptyRootPath";
    public static String CONTENT_DAM_IMAGE_2="/content/dam/image2";
    public static String DEFAULT_VALUE="defaultValue";
    public static String ELEMENT_CONTENT="elementContent";
    public static String ELEMENT_NAME="elementName";

    @InjectMocks
    BannerBoxProductServiceImpl bannerBoxProductService;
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

    @Test
    void testGetData() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(ELEMENT_NAME);
        when(contentElementMock.getContent()).thenReturn(ELEMENT_CONTENT);

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        Map<String, Object> result = bannerBoxProductService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        assertEquals(ELEMENT_CONTENT, result.get(ELEMENT_NAME));
        // Add more assertions if needed
    }

    @Test
    void testGetDataCategoryPath() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(DEFAULT_VALUE);
        when(contentElementMock.getContent()).thenReturn("true");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);

        // Call the method under test
        Map<String, Object> result = bannerBoxProductService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }

    @Test
    void testGetDataCategoryPathFalse() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(DEFAULT_VALUE);
        when(contentElementMock.getContent()).thenReturn("false");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);

        // Call the method under test
        Map<String, Object> result = bannerBoxProductService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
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
        FragmentData contentElementValue = Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType = Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(true);
        // Mock behavior for getValue() method
        when(contentElementValue.getValue()).thenReturn(new String[]{"value1", "value2"});
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource = Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);

        // Call the method under test
        Map<String, Object> result = bannerBoxProductService.getData(resource, contentFragment);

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
        FragmentData contentElementValue = Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType = Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(false);
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource = Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        // Call the method under test
        Map<String, Object> result = bannerBoxProductService.getData(resource, contentFragment);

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
        Map<String, Object> result = bannerBoxProductService.getFragmentData(resource, new HashMap<>());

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
        Map<String, Object> result = bannerBoxProductService.getFragmentData(resource, new HashMap<>());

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
        Map<String, Object> result = bannerBoxProductService.getFragmentData(resource, new HashMap<>());


        // Assert the result
        assertEquals(2, result.size());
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
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn(CONTENT_DAM_IMAGE_2);
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);
        // Act
        JsonObject result = bannerBoxProductService.getCFData("data/path/add");
        assertEquals(1, result.size());
    }

    @Test
     void testGetCFData_NullRootPath() {

        // Act
        JsonObject result = bannerBoxProductService.getCFData(null);

        assertEquals(1, result.size());
    }

    @Test
     void testGetBannerBoxCfProductListingData_NullRootPath() {
        // Act
        JsonObject result = bannerBoxProductService.getBannerBoxCfProductListingData(null);
        assertEquals(1, result.size());
    }

    @Test
     void testGetBannerBoxCfProductListingData_NonNullRootPath() {

        String nonNullRootPath = YOUR_NON_NULL_OR_EMPTY_ROOT_PATH;
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn("data");
        // Act
        JsonObject result = bannerBoxProductService.getBannerBoxCfProductListingData(nonNullRootPath);
        assertEquals(1, result.size());
    }

    @Test
     void testGetProductListingCFData_NullRootPath() {
        // Act
        Map<String, Object> result = bannerBoxProductService.getProductListingCFData(null);
        // Assert
        assertEquals(1, result.size());
    }

    @Test
     void testGetProductListingCFData_NonNullRootPath() {

        String nonNullRootPath = YOUR_NON_NULL_OR_EMPTY_ROOT_PATH;
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn("data");
        // Act
        Map<String, Object> result = bannerBoxProductService.getProductListingCFData(nonNullRootPath);

        assertEquals(0, result.size());
    }

    @Test
     void testGetProductListingCFData_NullResource() {

        String nonNullRootPath = YOUR_NON_NULL_OR_EMPTY_ROOT_PATH;
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Act
        Map<String, Object> result = bannerBoxProductService.getProductListingCFData(nonNullRootPath);

        assertEquals(0, result.size());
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
        JsonObject result = bannerBoxProductService.getFragmentDataObject(resource, new JsonObject());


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
        JsonObject result = bannerBoxProductService.getFragmentDataObject(resource, new JsonObject());
        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetFragmentDataObjectWithAsset() {
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        // Mock resource
        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        ContentFragment contentFragmentMock = Mockito.mock(ContentFragment.class);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);

        // Call the method under test
        Map<String, Object> result = bannerBoxProductService.getFragmentData(resource, new HashMap<>());

        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testgetContentFragmentData_NullResource() {


        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Act
       List<Map<String, Object>> result = bannerBoxProductService.getContentFragmentData(null);

        assertEquals(1, result.size());
    }
    @Test
    void testgetContentFragmentDataNonNullResource() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        String nonNullRootPath = YOUR_NON_NULL_OR_EMPTY_ROOT_PATH;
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
        when(row2.getPath()).thenReturn(CONTENT_DAM_IMAGE_2);
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);
        // Act
        List<Map<String, Object>> result = bannerBoxProductService.getContentFragmentData(nonNullRootPath);

        assertEquals(2, result.size());
    }
    @Test
    void testGetContentFragmentDataNullResource() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        String nonNullRootPath = YOUR_NON_NULL_OR_EMPTY_ROOT_PATH;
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
        when(row2.getPath()).thenReturn(CONTENT_DAM_IMAGE_2);
        // Mocking executeQuery and fetchAssetList methods

        List<Map<String, Object>> result = bannerBoxProductService.getContentFragmentData(nonNullRootPath);

        assertEquals(0, result.size());
    }
    @Test
    void testGetDataContentFragmentObject() {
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
        FragmentData contentElementValue = Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType = Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(true);
        // Mock behavior for getValue() method
        when(contentElementValue.getValue()).thenReturn(new String[]{"value1", "value2"});
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource = Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        when(referenceResource.getName()).thenReturn("data");
        // Call the method under test
       JsonObject result = bannerBoxProductService.getContentFragmentData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }

    @Test
    void testGetDataContentFragment() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(ELEMENT_NAME);
        when(contentElementMock.getContent()).thenReturn(ELEMENT_CONTENT);

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        JsonObject result = bannerBoxProductService.getContentFragmentData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentFragmentPathTrue() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(DEFAULT_VALUE);
        when(contentElementMock.getContent()).thenReturn("true");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);

        // Call the method under test
        JsonObject result = bannerBoxProductService.getContentFragmentData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentFragmentPathFalse() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(DEFAULT_VALUE);
        when(contentElementMock.getContent()).thenReturn("false");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);

        // Call the method under test
        JsonObject result = bannerBoxProductService.getContentFragmentData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentFragmentIsNotMulti() {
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
        FragmentData contentElementValue = Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType = Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(false);
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource = Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        when(referenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        when(referenceResource.getName()).thenReturn("data");
        // Call the method under test
        JsonObject result = bannerBoxProductService.getContentFragmentData(resource, contentFragment);
        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }

}

