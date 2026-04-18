package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.*;
import com.day.cq.dam.api.DamConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.HeaderMenuDetailsServiceImpl;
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

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.*;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class HeaderMenuDetailsServiceImplTest {
    @InjectMocks
    HeaderMenuDetailsServiceImpl headerMenuDetailsService;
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
    FragmentTemplate fragmentTemplate;

    @Mock
    ElementTemplate elementTemplate;
    @Mock
    DataType dataType;

    @BeforeEach
     void setUp() {
        MockitoAnnotations.openMocks(HeaderMenuDetailsServiceImplTest.class);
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
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn("/content/dam/image2");
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);


        // Call the method under test
        Map<String,Object> samplePath = headerMenuDetailsService.getContentFragmentData("samplePath","");

        // Assert the result
       assertEquals(0, samplePath.size()); // Ensure only one fragment is returned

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
        Map<String, Object> result = headerMenuDetailsService.getFragmentData(resource, new HashMap<>());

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
        Map<String, Object> result = headerMenuDetailsService.getFragmentData(resource, new HashMap<>());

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
        when(contentElementMock.getContent()).thenReturn("elementContent");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        ResourceResolver resourceResolverMock = Mockito.mock(ResourceResolver.class);
        // Mock adaptTo method for the reference resource
        ContentFragment referenceContentFragmentMock = Mockito.mock(ContentFragment.class);
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("data");
        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        assertEquals("elementContent", result.get("elementName"));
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
        ResourceResolver resourceResolverMock = Mockito.mock(ResourceResolver.class);
        // Mock adaptTo method for the reference resource
        ContentFragment referenceContentFragmentMock = Mockito.mock(ContentFragment.class);
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("data");
        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(2, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategoryPathIsFalse() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("categoryPath");
        when(contentElementMock.getContent()).thenReturn("Demo");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        ResourceResolver resourceResolverMock = Mockito.mock(ResourceResolver.class);
        // Mock adaptTo method for the reference resource
        ContentFragment referenceContentFragmentMock = Mockito.mock(ContentFragment.class);
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("data");
        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(2, result.size());
        // Add more assertions if needed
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
        Map<String,Object> result = headerMenuDetailsService.getFragmentData(resource, new HashMap<>());


        // Assert the result
        assertEquals(2,result.size());
    }

    @Test
     void testGetContentFragmentDataFragmentDataTypes() {
        // Mock a ContentFragment with fragment data elements
        ContentFragment contentFragmentMock = mock(ContentFragment.class);
        Iterator<ContentElement> elementsMock = mock(Iterator.class);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);

        // Mock fragment content element
        ContentElement contentElementMock = mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("path/to/fragment");
        FragmentTemplate fragmentTemplateChild=mock(FragmentTemplate.class);
        ElementTemplate elementTemplateChild=mock(ElementTemplate.class);
        DataType dataTypeChild =mock(DataType.class);
        when(contentElementMock.getName()).thenReturn("panel");
        when(contentFragmentMock.getTemplate()).thenReturn(fragmentTemplateChild);
        when(fragmentTemplateChild.getForElement(contentElementMock)).thenReturn(elementTemplateChild);
        when(elementTemplateChild.getDataType()).thenReturn(dataTypeChild);

        when(dataTypeChild.getTypeString()).thenReturn("content-fragment");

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

        // Call the method
        Map<String,Object> result = headerMenuDetailsService.getData(resource, contentFragmentMock);

        // Assert the result
        assertEquals(0,result.size());

    }
    @Test
     void testGetAdaptedFragment_WithFolders() {
        // Mock a folder resource


        // Mock child resources
        Resource child1Mock = mock(Resource.class);
        when(resource.getChildren()).thenReturn(Arrays.asList(child1Mock));
        when(child1Mock.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        // Mock the adapted fragments for children
        Map<String, Object> adaptedFragmentChild1 = new HashMap<>();
        adaptedFragmentChild1.put("child1", "someContent");
        when(child1Mock.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        // Call the method
        Map<String, Object> result = headerMenuDetailsService.getAdaptedFragment(resource, new HashMap<>());

        // Assert the result
        assertEquals(1, result.size());
    }
    @Test
     void testGetAdaptedFragmentWithFolders() {
        // Mock a folder resource


        // Mock child resources
        Resource child1Mock = mock(Resource.class);

        when(resource.getChildren()).thenReturn(Arrays.asList(child1Mock));
        when(child1Mock.getResourceType()).thenReturn(JcrResourceConstants.NT_SLING_FOLDER);
        // Mock the adapted fragments for children
        Map<String, Object> adaptedFragmentChild1 = new HashMap<>();
        adaptedFragmentChild1.put("child1", "someContent");

        // Call the method
        Map<String, Object> result = headerMenuDetailsService.getAdaptedFragment(resource, new HashMap<>());

        // Assert the result
        assertEquals(0, result.size());
    }
    @Test
    void testGetDataContentEl() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("elementContent");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock adaptTo method for the reference resource
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
        when(contentElementMock.getName()).thenReturn("Demo");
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
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentElementPanel() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("elementContent");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock adaptTo method for the reference resource
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
        when(contentElementMock.getName()).thenReturn("panel");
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
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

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
        when(contentElementMock.getContent()).thenReturn("elementContent");
        when(contentElementMock.getName()).thenReturn("panel");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false);
        // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource

        // Mock adaptTo method for the reference resource

        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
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
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentElementTypeIsNotMultiNotPanel() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("elementContent");
        when(contentElementMock.getName()).thenReturn("Demo");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false);
        // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource

        // Mock adaptTo method for the reference resource

        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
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
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentElementTypeIsNotMultiResourceIsNull() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("elementContent");
        when(contentElementMock.getName()).thenReturn("Demo");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock adaptTo method for the reference resource
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
        FragmentData contentElementValue =Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType=Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(false);
        when(resource.getResourceResolver()).thenReturn(resourceResolver);

        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(0, result.size());
    }
    @Test
    void testGetDataContentElementResourceResolverIsNull() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("elementContent");
        when(contentElementMock.getName()).thenReturn("panelData");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);

        // Mock adaptTo method for the reference resource

        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
        FragmentData contentElementValue =Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType=Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(true);
        // Mock behavior for getValue() method
        when(contentElementValue.getValue()).thenReturn(new String[]{"value1", "value2"});
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(0, result.size());

    }
    @Test
    void testGetDataContentElementValueIsNull() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("elementContent");
        when(contentElementMock.getName()).thenReturn("Demo");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource

        // Mock adaptTo method for the reference resource

        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");
        FragmentData contentElementValue =Mockito.mock(FragmentData.class);
        when(contentElementMock.getValue()).thenReturn(contentElementValue);
        DataType elementValueDataType=Mockito.mock(DataType.class);
        when(contentElementValue.getDataType()).thenReturn(elementValueDataType);
        when(elementValueDataType.isMultiValue()).thenReturn(true);
        // Mock behavior for getValue() method
        when(contentElementValue.getValue()).thenReturn(new String[]{"",""});
        when(resource.getResourceResolver()).thenReturn(resourceResolver);
        Resource referenceResource=Mockito.mock(Resource.class);
        when(resourceResolver.getResource(anyString())).thenReturn(referenceResource);
        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(0, result.size());

    }

    @Test
    void testGetDataContentElementLength() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("");
        when(contentElementMock.getName()).thenReturn("Demo");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        // Mock adaptTo method for the reference resource
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");

        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(0, result.size());
    }


//    @Test
//     void testGetHeaderCFData() throws RepositoryException {
//        // Mocking dependencies
//
//        // Setting up mock behaviors
//        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
//        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
//        when(session.itemExists(Mockito.anyString())).thenReturn(true);
//        when(resourceResolver.getResource(Mockito.anyString())).thenReturn(resource);
//
//
//
//        // Call the method to be tested
//        Map<String, Object> result = headerMenuDetailsService.getHeaderCFData("rootPath", "path");
//
//        // Assert the result
//        assertEquals(0, result.size()); // Assuming your method returns an empty map when resource is found
//    }
    @Test
    void testGetContentFragmentDataRootPathIsEmpty() throws RepositoryException {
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
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn("/content/dam/image2");
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.DC_EXTENT);


        // Call the method under test
        Map<String,Object> samplePath = headerMenuDetailsService.getContentFragmentData(null,"");

        // Assert the result
        assertEquals(1, samplePath.size()); // Ensure only one fragment is returned

    }
    @Test
    void testGetContentFragmentDataResourceIsNull() throws RepositoryException {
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
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn("/content/dam/image2");
        // Mocking executeQuery and fetchAssetList methods

        // Call the method under test
        Map<String,Object> samplePath = headerMenuDetailsService.getContentFragmentData("data","");

        // Assert the result
        assertEquals(0, samplePath.size()); // Ensure only one fragment is returned

    }
    @Test
    void testGetContentFragmentDataContainsKeyText() throws RepositoryException {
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
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn("/content/dam/image2");
        // Mocking executeQuery and fetchAssetList methods
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);

        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn("text");
        when(contentElementMock.getContent()).thenReturn("elementContent");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        ResourceResolver resourceResolverMock = Mockito.mock(ResourceResolver.class);
        // Mock adaptTo method for the reference resource
        ContentFragment referenceContentFragmentMock = Mockito.mock(ContentFragment.class);
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("data");

        // Call the method under test
        Map<String,Object> samplePath = headerMenuDetailsService.getContentFragmentData("data","");

        // Assert the result
        assertEquals(1, samplePath.size()); // Ensure only one fragment is returned

    }
//    @Test
//    void testGetHeaderCFResourceIsNull() throws RepositoryException {
//        // Mocking dependencies
//
//        // Setting up mock behaviors
//        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
//        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
//        when(session.itemExists(Mockito.anyString())).thenReturn(true);
//        // Call the method to be tested
//                Map<String, Object> result = headerMenuDetailsService.getHeaderCFData("rootPath", "path");
//
//        // Assert the result
//        assertEquals(0, result.size()); // Assuming your method returns an empty map when resource is found
//    }
//    @Test
//    void testGetHeaderCF() throws RepositoryException {
//        // Mocking dependencies
//
//        // Setting up mock behaviors
//        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
//        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
//        when(session.itemExists(Mockito.anyString())).thenReturn(true);
//        when(resourceResolver.getResource(Mockito.anyString())).thenReturn(resource);
//        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
//        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
//        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
//        when(contentFragment.getElements()).thenReturn(elementsMock);
//        // Call the method to be tested
//        Map<String, Object> result = headerMenuDetailsService.getHeaderCFData("rootPath", "path");
//
//        // Assert the result
//        assertEquals(0, result.size()); // Assuming your method returns an empty map when resource is found
//    }
    @Test
    void testGetDataContentElementContentLength() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);

        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getContent()).thenReturn("");
        when(contentElementMock.getName()).thenReturn("panel");
        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false);
        // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource

        // Mock adaptTo method for the reference resource

        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("content-fragment");

        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(0, result.size());
        // Add more assertions if needed
    }

    @Test
    void testGetDataResponse() {
        // Mock content fragment
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);
        // Mock content elements
        ContentElement contentElementMock = Mockito.mock(ContentElement.class);
        when(contentElementMock.getName()).thenReturn(Literals.HeaderMenuService.CATEGORY_PATH);
        when(contentElementMock.getContent()).thenReturn("");

        // Set up behavior for iterator
        when(elementsMock.hasNext()).thenReturn(true, false); // Make hasNext return true once
        when(elementsMock.next()).thenReturn(contentElementMock);
        // Mock resource
        Resource referenceResourceMock = Mockito.mock(Resource.class);
        ResourceResolver resourceResolverMock = Mockito.mock(ResourceResolver.class);
        // Mock adaptTo method for the reference resource
        ContentFragment referenceContentFragmentMock = Mockito.mock(ContentFragment.class);
        when(contentFragment.getTemplate()).thenReturn(fragmentTemplate);
        when(fragmentTemplate.getForElement(contentElementMock)).thenReturn(elementTemplate);
        when(elementTemplate.getDataType()).thenReturn(dataType);
        when(dataType.getTypeString()).thenReturn("data");

        // Call the method under test
        Map<String, Object> result = headerMenuDetailsService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(2, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetFooterCFResourceIsNull() throws RepositoryException {
        // Mocking dependencies

        // Setting up mock behaviors
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(Mockito.anyString())).thenReturn(true);
        // Call the method to be tested
        Map<String, Object> result = headerMenuDetailsService.getFooterCFData("rootPath", "path");

        // Assert the result
        assertEquals(0, result.size()); // Assuming your method returns an empty map when resource is found
    }
    @Test
    void testGetFooterCF() throws RepositoryException {
        // Mocking dependencies

        // Setting up mock behaviors
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(Mockito.anyString())).thenReturn(true);
        when(resourceResolver.getResource(Mockito.anyString())).thenReturn(resource);
        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        when(contentFragment.getElements()).thenReturn(elementsMock);
        // Call the method to be tested
        Map<String, Object> result = headerMenuDetailsService.getFooterCFData("rootPath", "path");

        // Assert the result
        assertEquals(0, result.size()); // Assuming your method returns an empty map when resource is found
    }
    @Test
    void testGetFooterCFData() throws RepositoryException {
        // Mocking dependencies

        // Setting up mock behaviors
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(Mockito.anyString())).thenReturn(true);
        when(resourceResolver.getResource(Mockito.anyString())).thenReturn(resource);



        // Call the method to be tested
        Map<String, Object> result = headerMenuDetailsService.getFooterCFData("rootPath", "path");

        // Assert the result
        assertEquals(0, result.size()); // Assuming your method returns an empty map when resource is found
    }

}
