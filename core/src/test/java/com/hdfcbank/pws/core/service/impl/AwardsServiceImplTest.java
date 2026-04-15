package com.hdfcbank.pws.core.service.impl;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.dam.api.DamConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.AwardsServiceImpl;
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
import java.util.*;

import static com.hdfcbank.pws.core.services.impl.LanguageModelServiceImpl.addUrlInMap;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class AwardsServiceImplTest {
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
    Resource resolverData;

    @Mock
    ContentFragment contentFragment;


    @Mock
    private Node node;

    @Mock
    private Node nodeData;

    @Mock
    private NodeIterator variationIterator;

    @Mock
    private Node variationNode;

    @Mock
    private PropertyIterator propertyIterator;

    @Mock
    private Property property;



    @InjectMocks
    AwardsServiceImpl languageModelService;
    @Test
    void testGetData() throws RepositoryException {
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
        // Call the method under test
        Map<String, Object> result = languageModelService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        assertEquals(ELEMENT_CONTENT, result.get("elementName"));
        // Add more assertions if needed
    }
    @Test
    void testGetDataCategoryPath() throws RepositoryException {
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

        // Call the method under test
        Map<String, Object> result = languageModelService.getData(referenceResourceMock, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentEl() throws RepositoryException {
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
        Map<String, Object> result = languageModelService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
    void testGetDataContentElementTypeIsNotMulti() throws RepositoryException {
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
        Map<String, Object> result = languageModelService.getData(resource, contentFragment);

        // Assert the result
        assertEquals(1, result.size());
        // Add more assertions if needed
    }

    @Test
    void testAddUrlInMap() {
        // Create test data
        String path = "/example/path";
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
    void testGetFragmentData_FolderWithAssets() throws RepositoryException {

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
        Map<String,Object> result = languageModelService.getFragmentData(resource, new HashMap<>());


        // Assert the result
        assertEquals(2,result.size());
    }
    @Test
    void testGetFragmentDataWithAsset() throws RepositoryException {
        Iterator<ContentElement> elementsMock = Mockito.mock(Iterator.class);
        // Mock resource
        when(resource.getResourceType()).thenReturn(DamConstants.NT_DAM_ASSET);
        ContentFragment contentFragmentMock = Mockito.mock(ContentFragment.class);
        when(resource.adaptTo(ContentFragment.class)).thenReturn(contentFragmentMock);
        when(contentFragmentMock.getElements()).thenReturn(elementsMock);

        // Call the method under test
        Map<String, Object> result = languageModelService.getFragmentData(resource, new HashMap<>());

        // Assert the result
        assertEquals(0, result.size());
        // Add assertions specific to the data returned from getData method
    }
    @Test
    void testGetAwardsCFDataException() {
        // Mocking behavior
        String path = "/example/root/path";

        Map<String, Object> expectedMap = new HashMap<>();
        // Call the method
        Map<String, Object> result = languageModelService.getAwardsCFData(path);
        // Verify behavior
        // Assert result
        assertEquals(expectedMap, result);
    }
    @Test
    void testGetAwardsCFData() throws RepositoryException {
        // Mocking behavior
        String path = "/example/root/path";
        Map<String, Object> expectedMap = new HashMap<>();
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.itemExists(path)).thenReturn(true);
        when(resourceResolver.getResource(path)).thenReturn(resource);

        when(resource.getResourceType()).thenReturn("Demo");
        // Call the method
        Map<String, Object> result = languageModelService.getAwardsCFData(path);
        // Verify behavior
        // Assert result
        assertEquals(expectedMap, result);
    }

    @Test
    void testGetContentFragmentVariation() throws RepositoryException {

        // Set up behavior for mocks
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);

        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(resourceResolver.getResource(anyString())).thenReturn(resolverData);
        when(resolverData.adaptTo(Node.class)).thenReturn(nodeData);
        when(nodeData.getNodes()).thenReturn(variationIterator);
        when(variationIterator.hasNext()).thenReturn(true, false);  // Simulate one node iteration

        when(variationIterator.nextNode()).thenReturn(variationNode);
        when(variationNode.getProperties()).thenReturn(propertyIterator);

        // Simulate property iterator behavior
        when(propertyIterator.hasNext()).thenReturn(true, false);  // One property
        when(propertyIterator.nextProperty()).thenReturn(property);
        when(property.getName()).thenReturn("propertyName");
        when(property.getValue()).thenReturn(mock(Value.class));
        when(property.getValue().getString()).thenReturn("propertyValue");

        // Act
        List<Map<String, Object>> result = languageModelService.getContentFragmentVariation(resource);

        // Assert
        assertNotNull(result);
        assertEquals(1, result.size());

        Map<String, Object> responseMap = result.get(0);
        assertEquals("propertyValue", responseMap.get("propertyName"));
    }
    @Test
    void testGetContentFragmentVariationEmpty() throws RuntimeException {

        // Set up behavior for mocks

        // Act
        List<Map<String, Object>> result = languageModelService.getContentFragmentVariation(resource);

        // Assert
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }
}
