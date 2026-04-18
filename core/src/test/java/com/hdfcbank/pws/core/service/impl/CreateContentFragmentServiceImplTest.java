package com.hdfcbank.pws.core.service.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;

import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.CreateContentFragmentServiceImpl;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;

import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import static junitx.framework.Assert.assertEquals;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class CreateContentFragmentServiceImplTest {
    @InjectMocks
    CreateContentFragmentServiceImpl createContentFragmentService;
    @Mock
    ResourceHelper resourceHelper;
    @Mock
    ResourceResolver resourceResolver;

    @Mock
    ContentFragment contentFragment;
    @Mock
    Resource  resource;
    @Mock
    Session session;

    @Mock
    Node node;

    @Mock
    FragmentTemplate fragmentTemplate;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(CreateContentFragmentServiceImpl.class);
    }

    @Test
     void testSetValueInContentFragment() throws ContentFragmentException {
        // Prepare test data
        String[] values = {"value1", "value2"};
        String[] keys = {"key1", "key2"};
        ContentFragment newFragment = mock(ContentFragment.class);
        ContentElement element = mock(ContentElement.class);
       when(newFragment.hasElement(anyString())).thenReturn(true, true);
        when(newFragment.getElement("key1")).thenReturn(element);
        when(newFragment.getElement("key2")).thenReturn(element);
        // Call the method under test
        Map<String, String> result = createContentFragmentService.setValueInContentFragment(values, keys, newFragment);

        // Assert the result
        assertEquals(2, result.size());
        assertEquals("value1", result.get("key1"));
        assertEquals("value2", result.get("key2"));
    }

    @Test
     void testFindIndexOfArray() {
        // Test when value is found at the beginning of the array
        String[] array1 = {"apple", "banana", "orange", "grape", "kiwi"};
        assertEquals(0, createContentFragmentService.findIndexOfArray(array1, "apple"));

        // Test when value is found in the middle of the array
        String[] array2 = {"apple", "banana", "orange", "grape", "kiwi"};
        assertEquals(2, createContentFragmentService.findIndexOfArray(array2, "orange"));

        // Test when value is found at the end of the array
        String[] array3 = {"apple", "banana", "orange", "grape", "kiwi"};
        assertEquals(4, createContentFragmentService.findIndexOfArray(array3, "kiwi"));

        // Test when value is not present in the array
        String[] array4 = {"apple", "banana", "orange", "grape", "kiwi"};
        assertEquals(-1, createContentFragmentService.findIndexOfArray(array4, "pear"));

        // Test when array is empty
        String[] array5 = {};
        assertEquals(-1, createContentFragmentService.findIndexOfArray(array5, "apple"));
    }

    @Test
     void testToCamelCase() {
        // Test converting a normal string to camel case
        assertEquals("helloWorld", createContentFragmentService.toCamelCase("hello world"));

        // Test converting a string with underscores to camel case
        assertEquals("helloWorld", createContentFragmentService.toCamelCase("hello_world"));

        // Test converting a string with spaces to camel case
        assertEquals("helloWorld", createContentFragmentService.toCamelCase("hello world"));

        // Test converting an empty string to camel case
        assertEquals("", createContentFragmentService.toCamelCase(""));

        // Test converting a single character string to camel case
        assertEquals("a", createContentFragmentService.toCamelCase("A"));

        // Test converting a string with only one word to camel case
        assertEquals("hello", createContentFragmentService.toCamelCase("Hello"));
    }
    @Test
     void testStoreCSVDataContentFragmentVariations() throws IOException, CsvException, ContentFragmentException, RepositoryException {
        String modelContentFragmentPath="/conf/housingdevelopmentfinancecorp/settings/dam/cfm/models/demo-content-fragment";
        String rootPath="/content/dam/housingdevelopmentfinancecorp/content-fragments/demo-content-fragment";
        Resource cfParentResc = mock(Resource.class);
        Node existingNode=mock(Node.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getNode(anyString())).thenReturn(node);
        when(node.hasNode(anyString())).thenReturn(true);
        when(node.getNode(anyString())).thenReturn(existingNode);
        CSVReader csvReader = mock(CSVReader.class);
        List<String[]> rows = new ArrayList<>();
        String[] headers = {"key1", "key2", "key3"};
        rows.add(headers);
        String[] row1 = {"value1", "value2", "value3"};
        String[] row2 = {"value4", "value5", "value6"};
        String[] row3 ={"value7", "value8", "value9"};
        rows.add(row1);
        rows.add(row2);
        rows.add(row3);
        when(csvReader.readAll()).thenReturn(rows);
        when(resourceResolver.getResource(modelContentFragmentPath)).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        when(resourceResolver.resolve(rootPath)).thenReturn(cfParentResc);
        when(fragmentTemplate.createFragment(any(), anyString(), anyString())).thenReturn(contentFragment);
        ContentElement element = mock(ContentElement.class);
       when(contentFragment.hasElement(anyString())).thenReturn(true, true, false);
        when(contentFragment.getElement(anyString())).thenReturn(element);
        // Call the method under test
        String result = createContentFragmentService.storeCSVDataContentFragment(csvReader, rootPath, modelContentFragmentPath, "key2", true);

        // Assert the result
        assertEquals("[{key1=value1, key2=value2, key3=value3}, {key1=value4, key2=value5, key3=value6}, {key1=value7, key2=value8, key3=value9}]", result);
    }
    @Test
     void testStoreCSVDataContentFragment() throws IOException, CsvException, ContentFragmentException, RepositoryException {
        String modelContentFragmentPath="/conf/housingdevelopmentfinancecorp/settings/dam/cfm/models/demo-content-fragment";
        String rootPath="/content/dam/housingdevelopmentfinancecorp/content-fragments/demo-content-fragment";
        Resource cfParentResc = mock(Resource.class);
        Node existingNode=mock(Node.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getNode(anyString())).thenReturn(node);
        when(node.hasNode(anyString())).thenReturn(true);
        when(node.getNode(anyString())).thenReturn(existingNode);
        CSVReader csvReader = mock(CSVReader.class);
        List<String[]> rows = new ArrayList<>();
        String[] headers = {"key1", "key2", "key3"};
        rows.add(headers);
        String[] row1 = {"value1", "value2", "value3"};
        String[] row2 = {"value4", "value5", "value6"};
        String[] row3 ={"value7", "value8", "value9"};
        rows.add(row1);
        rows.add(row2);
        rows.add(row3);
        when(csvReader.readAll()).thenReturn(rows);
        when(resourceResolver.getResource(modelContentFragmentPath)).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        when(resourceResolver.resolve(rootPath)).thenReturn(cfParentResc);
        when(fragmentTemplate.createFragment(any(), anyString(), anyString())).thenReturn(contentFragment);
        ContentElement element = mock(ContentElement.class);
       when(contentFragment.hasElement(anyString())).thenReturn(true, true, false);
        when(contentFragment.getElement(anyString())).thenReturn(element);
        // Call the method under test
        String result = createContentFragmentService.storeCSVDataContentFragment(csvReader, rootPath, modelContentFragmentPath, "key2", false);

        // Assert the result
        assertEquals("[{key1=value1, key2=value2, key3=value3}, {key1=value4, key2=value5, key3=value6}, {key1=value7, key2=value8, key3=value9}]", result);
    }
    @Test
     void testStoreCSVDataContentFragment_EmptyCSV() throws IOException, CsvException {
        String modelContentFragmentPath="/conf/housingdevelopmentfinancecorp/settings/dam/cfm/models/demo-content-fragment";
        CSVReader csvReader = mock(CSVReader.class);
        // Setup CSVReader behavior for empty CSV
        when(csvReader.readAll()).thenReturn(new ArrayList<>());
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(modelContentFragmentPath)).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        // Call the method under test
        String result = createContentFragmentService.storeCSVDataContentFragment(csvReader, "/rootPath", modelContentFragmentPath, "propertyName", true);

        // Assert the result
        assertEquals("CSV file is empty", result);
    }
    @Test
     void testStoreCSVDataContentFragment_CsvException() throws IOException, ContentFragmentException, CsvException {
        CSVReader csvReader = mock(CSVReader.class);
        // Setup CSVReader behavior for CSV exception
        when(csvReader.readAll()).thenThrow(CsvException.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        // Call the method under test
        String result = createContentFragmentService.storeCSVDataContentFragment(csvReader, "/rootPath", "/modelContentFragmentPath", "propertyName", true);


        assertEquals("com.opencsv.exceptions.CsvException",result);
        // Assert the result
        // Assert an appropriate error message or behavior according to your implementation
    }
}