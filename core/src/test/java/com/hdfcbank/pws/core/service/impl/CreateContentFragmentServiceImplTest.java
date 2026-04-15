package com.hdfcbank.pws.core.service.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;

import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.google.gson.JsonArray;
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

import static junit.framework.Assert.assertNull;
import static junitx.framework.Assert.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class CreateContentFragmentServiceImplTest {
   public static String VALUE_2="value2";
   public static String VALUE_1="value1";
   public static String BANANA="banana";
   public static String GRAPE="grape";
   public static String APPLE="apple";
   public static String ORANGE="orange";
   public static String HELLO_WORLD="helloWorld";
   public static String ROOT="/conf/housingdevelopmentfinancecorp/settings/dam/cfm/models/demo-content-fragment";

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
    Node nodeFolder;


    @Mock
    FragmentTemplate fragmentTemplate;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(CreateContentFragmentServiceImpl.class);
    }

    @Test
     void testSetValueInContentFragment() throws ContentFragmentException {
        // Prepare test data
        String[] values = {VALUE_1, VALUE_2};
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
        assertEquals(VALUE_1, result.get("key1"));
        assertEquals(VALUE_2, result.get("key2"));
    }

    @Test
     void testFindIndexOfArray() {
        // Test when value is found at the beginning of the array
        String[] array1 = {APPLE, BANANA, ORANGE, GRAPE, "kiwi"};
        assertEquals(0, createContentFragmentService.findIndexOfArray(array1, APPLE));

        // Test when value is found in the middle of the array
        String[] array2 = {APPLE, BANANA, ORANGE, GRAPE, "kiwi"};
        assertEquals(2, createContentFragmentService.findIndexOfArray(array2, ORANGE));

        // Test when value is found at the end of the array
        String[] array3 = {APPLE, BANANA, ORANGE, GRAPE, "kiwi"};
        assertEquals(4, createContentFragmentService.findIndexOfArray(array3, "kiwi"));

        // Test when value is not present in the array
        String[] array4 = {APPLE, BANANA, ORANGE, GRAPE, "kiwi"};
        assertEquals(-1, createContentFragmentService.findIndexOfArray(array4, "pear"));

        // Test when array is empty
        String[] array5 = {};
        assertEquals(-1, createContentFragmentService.findIndexOfArray(array5, APPLE));
    }

    @Test
     void testToCamelCase() {
        // Test converting a normal string to camel case
        assertEquals(HELLO_WORLD, createContentFragmentService.toCamelCase("hello world"));

        // Test converting a string with underscores to camel case
        assertEquals(HELLO_WORLD, createContentFragmentService.toCamelCase("hello_world"));

        // Test converting a string with spaces to camel case
        assertEquals(HELLO_WORLD, createContentFragmentService.toCamelCase("hello world"));

        // Test converting an empty string to camel case
        assertEquals("", createContentFragmentService.toCamelCase(""));

        // Test converting a single character string to camel case
        assertEquals("a", createContentFragmentService.toCamelCase("A"));

        // Test converting a string with only one word to camel case
        assertEquals("hello", createContentFragmentService.toCamelCase("Hello"));
    }
    @Test
     void testStoreCSVDataContentFragmentVariations() throws IOException, CsvException, ContentFragmentException, RepositoryException {
        String modelContentFragmentPath=ROOT;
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
        String[] headers = {"key1", "key2", "key3","key4", "key5", "key6","key7"};
        rows.add(headers);
        String[] row1 = {VALUE_1, VALUE_2, "value3","value4", "value5", "value6","value6"};
        String[] row2 = {"value4", "value5", "value6","value4", "value5", "value6","value6"};
        String[] row3 ={"value7", "value8", "value9","value4", "value5", "value6","value6"};
        rows.add(row1);
        rows.add(row2);
        rows.add(row3);
        when(csvReader.readAll()).thenReturn(rows);
        String path="/content/dam/housingdevelopmentfinancecorp/content-fragments/demo-content-fragment/value6/value4";
        when(resourceResolver.getResource(modelContentFragmentPath)).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        when(resourceResolver.resolve(path)).thenReturn(cfParentResc);
        when(fragmentTemplate.createFragment(any(), anyString(), anyString())).thenReturn(contentFragment);
        ContentElement element = mock(ContentElement.class);
        when(contentFragment.hasElement(anyString())).thenReturn(true, true, false);
        when(contentFragment.getElement(anyString())).thenReturn(element);

        String[] pathParts = path.split("/");
        when(session.getRootNode()).thenReturn(nodeFolder);
        // Second node: "test"
        when(nodeFolder.hasNode(pathParts[1])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[1], "sling:Folder")).thenReturn(nodeFolder);

        // Third node: "path"
        when(nodeFolder.hasNode(pathParts[2])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[2], "sling:Folder")).thenReturn(nodeFolder);

        when(nodeFolder.hasNode(pathParts[3])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[3], "sling:Folder")).thenReturn(nodeFolder);

        // Second node: "test"
        when(nodeFolder.hasNode(pathParts[4])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[4], "sling:Folder")).thenReturn(nodeFolder);

        when(nodeFolder.hasNode(pathParts[5])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[5], "sling:Folder")).thenReturn(nodeFolder);

        when(nodeFolder.hasNode(pathParts[6])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[6], "sling:Folder")).thenReturn(nodeFolder);

        // Second node: "test"
        when(nodeFolder.hasNode(pathParts[7])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[7], "sling:Folder")).thenReturn(nodeFolder);
        // Call the method under test
        JsonArray jsonArray= createContentFragmentService.storeCSVDataContentFragment(csvReader, rootPath, modelContentFragmentPath, "key2", true);

        // Assert the result
        assertNotNull(jsonArray);
    }
    @Test
     void testStoreCSVDataContentFragment() throws IOException, CsvException, ContentFragmentException, RepositoryException {
        String modelContentFragmentPath=ROOT;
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
        String[] headers = {"key1", "key2", "key3","key4", "key5", "key6","key7"};
        rows.add(headers);
        String[] row1 = {VALUE_1, VALUE_2, "value3","value4", "value5", "value6","value6"};
        String[] row2 = {"value4", "value5", "value6","value4", "value5", "value6","value6"};
        String[] row3 ={"value7", "value8", "value9","value4", "value5", "value6","value6"};
        rows.add(row1);
        rows.add(row2);
        rows.add(row3);
        when(csvReader.readAll()).thenReturn(rows);
        String path="/content/dam/housingdevelopmentfinancecorp/content-fragments/demo-content-fragment/value6/value4";
        when(resourceResolver.getResource(modelContentFragmentPath)).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        when(resourceResolver.resolve(path)).thenReturn(cfParentResc);
        when(fragmentTemplate.createFragment(any(), anyString(), anyString())).thenReturn(contentFragment);
        ContentElement element = mock(ContentElement.class);
       when(contentFragment.hasElement(anyString())).thenReturn(true, true, false);
        when(contentFragment.getElement(anyString())).thenReturn(element);

        String[] pathParts = path.split("/");
        when(session.getRootNode()).thenReturn(nodeFolder);
        // Second node: "test"
        when(nodeFolder.hasNode(pathParts[1])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[1], "sling:Folder")).thenReturn(nodeFolder);

        // Third node: "path"
        when(nodeFolder.hasNode(pathParts[2])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[2], "sling:Folder")).thenReturn(nodeFolder);

        when(nodeFolder.hasNode(pathParts[3])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[3], "sling:Folder")).thenReturn(nodeFolder);

        // Second node: "test"
        when(nodeFolder.hasNode(pathParts[4])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[4], "sling:Folder")).thenReturn(nodeFolder);

        when(nodeFolder.hasNode(pathParts[5])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[5], "sling:Folder")).thenReturn(nodeFolder);

        when(nodeFolder.hasNode(pathParts[6])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[6], "sling:Folder")).thenReturn(nodeFolder);

        // Second node: "test"
        when(nodeFolder.hasNode(pathParts[7])).thenReturn(false);
        when(nodeFolder.addNode(pathParts[7], "sling:Folder")).thenReturn(nodeFolder);
        // Call the method under test
        JsonArray jsonArray = createContentFragmentService.storeCSVDataContentFragment(csvReader, rootPath, modelContentFragmentPath, "key2", false);

        // Assert the result
        assertNotNull(jsonArray);
    }
    @Test
     void testStoreCSVDataContentFragment_EmptyCSV() throws IOException, CsvException {
        String modelContentFragmentPath=ROOT;
        CSVReader csvReader = mock(CSVReader.class);
        // Setup CSVReader behavior for empty CSV
        when(csvReader.readAll()).thenReturn(new ArrayList<>());
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(modelContentFragmentPath)).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        // Call the method under test
        JsonArray jsonArray  = createContentFragmentService.storeCSVDataContentFragment(csvReader, "/rootPath", modelContentFragmentPath, "propertyName", true);

        // Assert the result
        assertNull(jsonArray);
    }
    @Test
     void testStoreCSVDataContentFragment_CsvException() throws IOException, CsvException {
        CSVReader csvReader = mock(CSVReader.class);
        // Setup CSVReader behavior for CSV exception
        when(csvReader.readAll()).thenThrow(CsvException.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(FragmentTemplate.class)).thenReturn(fragmentTemplate);
        // Call the method under test
        JsonArray jsonArray = createContentFragmentService.storeCSVDataContentFragment(csvReader, "/rootPath", "/modelContentFragmentPath", "propertyName", true);


        assertEquals("com.opencsv.exceptions.CsvException",jsonArray.get(0).getAsJsonObject().get("Exception:-").getAsString());
        // Assert the result
        // Assert an appropriate error message or behavior according to your implementation
    }
    @Test
    void testCreateFolderPath() throws Exception {
        // Mock the behavior for the root node.
        when(session.getRootNode()).thenReturn(node);

        // Define the path to be created.
        String path = "content/test/path";
        String[] pathParts = path.split("/");

        // Mocking behavior for each node in the path.
        // First node: "content"
        when(node.hasNode(pathParts[0])).thenReturn(false);
        when(node.addNode(pathParts[0], "sling:Folder")).thenReturn(node);

        // Second node: "test"
        when(node.hasNode(pathParts[1])).thenReturn(false);
        when(node.addNode(pathParts[1], "sling:Folder")).thenReturn(node);

        // Third node: "path"
        when(node.hasNode(pathParts[2])).thenReturn(false);
        when(node.addNode(pathParts[2], "sling:Folder")).thenReturn(node);

        // The method call we are testing.
        createContentFragmentService.createFolderPath(session, path);

        // Verify that the correct methods were called.
        verify(session, times(1)).getRootNode();
        verify(node, times(1)).hasNode(pathParts[0]);
        verify(node, times(1)).addNode(pathParts[0], "sling:Folder");
    }
}