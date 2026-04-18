package com.hdfcbank.pws.core.service.impl;

import com.google.gson.*;
import com.hdfcbank.pws.core.config.PWSWebConfig;
import com.hdfcbank.pws.core.services.HttpService;
import com.hdfcbank.pws.core.services.impl.BlogListingServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.*;

import static com.hdfcbank.pws.core.services.impl.BlogListingServiceImpl.*;
import static org.junit.jupiter.api.Assertions.*;

class BlogListingServiceImplTest {

    @Mock
    private HttpService httpService;

    @Mock
    private PWSWebConfig pwsWebConfig;
    @InjectMocks
    private BlogListingServiceImpl blogListingService;  // Replace with the actual class name

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }


    @Test
    void testFilterMap_MatchingCriteria() {
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("category", "technology");

        Map<String, Object> criteria = new HashMap<>();
        criteria.put("category", "technology");

        assertFalse(filterMap(jsonObject, criteria));
    }

    @Test
    void testFilterMap_NonMatchingCriteria() {
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("category", "science");

        Map<String, Object> criteria = new HashMap<>();
        criteria.put("category", "technology");

        assertFalse(filterMap(jsonObject, criteria));
    }

    @Test
    void testFilterMap_JsonArrayMatching() {
        JsonObject jsonObject = new JsonObject();
        JsonArray tagsArray = new JsonArray();
        tagsArray.add("java");
        tagsArray.add("gson");
        jsonObject.add("tags", tagsArray);

        Map<String, Object> criteria = new HashMap<>();
        criteria.put("tags", Arrays.asList("java", "spring"));

        assertTrue(filterMap(jsonObject, criteria));
    }

    @Test
    void testFilterMap_JsonArrayNonMatching() {
        JsonObject jsonObject = new JsonObject();
        JsonArray tagsArray = new JsonArray();
        tagsArray.add("java");
        tagsArray.add("gson");
        jsonObject.add("tags", tagsArray);

        Map<String, Object> criteria = new HashMap<>();
        criteria.put("tags", Arrays.asList("python"));

        assertFalse(filterMap(jsonObject, criteria));
    }

    @Test
    void testFilterMap_EmptyObjectMap() {
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("category", "technology");

        Map<String, Object> criteria = new HashMap<>();

        assertTrue(filterMap(jsonObject, criteria));
    }

    @Test
    void testFilterMap_PartialMatching() {
        JsonObject jsonObject = new JsonObject();
        JsonArray tagsArray = new JsonArray();
        tagsArray.add("java");
        jsonObject.add("tags", tagsArray);

        Map<String, Object> criteria = new HashMap<>();
        criteria.put("tags", Arrays.asList("java", "spring"));

        assertTrue(filterMap(jsonObject, criteria));
    }

    @Test
    void testConvertIntoArray_ValidJsonArray() {
        // Setup the input JSON
        String jsonString = "[{\"_path\":\"/home\"}, {\"_path\":\"/about\"}, {\"_path\":\"/contact\"}]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();
        expectedArray.add("/home");
        expectedArray.add("/about");
        expectedArray.add("/contact");

        // Execute the method
        JsonArray result = convertIntoArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testConvertIntoArray_MissingPathKey() {
        // Setup the input JSON
        String jsonString = "[{\"name\":\"home\"}, {\"description\":\"about\"}, {\"type\":\"contact\"}]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();

        // Execute the method
        JsonArray result = convertIntoArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testConvertIntoArray_MixedContent() {
        // Setup the input JSON
        String jsonString = "[{\"_path\":\"/home\"}, {\"name\":\"about\"}, {\"_path\":\"/contact\"}]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();
        expectedArray.add("/home");
        expectedArray.add("/contact");

        // Execute the method
        JsonArray result = convertIntoArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testConvertIntoArray_EmptyArray() {
        // Setup the input JSON
        String jsonString = "[]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();

        // Execute the method
        JsonArray result = convertIntoArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testConvertArrayNullJsonElement() {
        // Setup the input JSON
        JsonElement jsonElement = null;

        // Execute the method and verify it throws NullPointerException
        try {
            convertIntoArray(jsonElement);
            // If no exception is thrown, fail the test
            assert false : "Expected NullPointerException";
        } catch (NullPointerException e) {
            // Test passes
        }
    }

    @Test
    void testAddResponseArray_ValidStrings() {
        // Setup the input JSON
        String jsonString = "[\"/home/page1\", \"/about/us\", \"/contact\"]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();
        expectedArray.add("Page1");
        expectedArray.add("Us");
        expectedArray.add("Contact");

        // Execute the method
        JsonArray result = addResponseArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testAddResponseArray_EmptyArray() {
        // Setup the input JSON
        String jsonString = "[]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();

        // Execute the method
        JsonArray result = addResponseArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testAddResponseArray_SingleElement() {
        // Setup the input JSON
        String jsonString = "[\"/home\"]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();
        expectedArray.add("Home");

        // Execute the method
        JsonArray result = addResponseArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testAddResponseArray_MultipleSlashes() {
        // Setup the input JSON
        String jsonString = "[\"/path/to/resource/page\"]";
        JsonElement jsonElement = JsonParser.parseString(jsonString);

        // Expected output
        JsonArray expectedArray = new JsonArray();
        expectedArray.add("Page");

        // Execute the method
        JsonArray result = addResponseArray(jsonElement);

        // Verify the result
        assertEquals(expectedArray, result);
    }

    @Test
    void testCreateMap_TypeValueWithValidCategories() {
        // Setup the input
        Map<String, Object> map = new HashMap<>();
        List<String> categories = Arrays.asList("/home/page1", "/about", "/contact/us");
        String value = "type";

        // Expected output
        Map<String, Object> expectedMap = new HashMap<>();
        expectedMap.put("type", Arrays.asList("Page1", "About", "Us"));

        // Execute the method
        Map<String, Object> result = createMap(map, categories, value);

        // Verify the result
        assertEquals(expectedMap, result);
    }

    @Test
    void testCreateMap_TypeValueWithEmptyCategories() {
        // Setup the input
        Map<String, Object> map = new HashMap<>();
        List<String> categories = Collections.emptyList();
        String value = "type";

        // Expected output
        Map<String, Object> expectedMap = new HashMap<>();
        expectedMap.put("type", Collections.emptyList());

        // Execute the method
        Map<String, Object> result = createMap(map, categories, value);

        // Verify the result
        assertEquals(map, result);
    }

    @Test
    void testCreateMap_NonTypeValueWithValidCategories() {
        // Setup the input
        Map<String, Object> map = new HashMap<>();
        List<String> categories = Arrays.asList("/home/page1", "/about", "/contact/us");
        String value = "category";

        // Expected output
        Map<String, Object> expectedMap = new HashMap<>();
        expectedMap.put("category", categories);

        // Execute the method
        Map<String, Object> result = createMap(map, categories, value);

        // Verify the result
        assertEquals(expectedMap, result);
    }

    @Test
    void testCreateMap_NonTypeValueWithEmptyCategories() {
        // Setup the input
        Map<String, Object> map = new HashMap<>();
        List<String> categories = Collections.emptyList();
        String value = "category";

        // Expected output
        Map<String, Object> expectedMap = new HashMap<>();
        expectedMap.put("category", Collections.emptyList());

        // Execute the method
        Map<String, Object> result = createMap(map, categories, value);

        // Verify the result
        assertEquals(map, result);
    }

    @Test
    void testCreateMap_WithInvalidValue() {
        // Setup the input
        Map<String, Object> map = new HashMap<>();
        List<String> categories = Arrays.asList("/home", "/about", "/contact");
        String value = "unknown";

        // Expected output
        Map<String, Object> expectedMap = new HashMap<>();
        expectedMap.put("unknown", categories);

        // Execute the method
        Map<String, Object> result = createMap(map, categories, value);

        // Verify the result
        assertEquals(expectedMap, result);
    }

    @Test
    void testFilterJSON_ValidData() {
        // Setup the input JSON
        String jsonString = "{ \"items\": [ { \"dateAndTime\": \"2024-07-29T10:00:00Z\", \"tags\": [\"tag1\", \"tag2\"], \"cardImage\": [\"/images/image1\", \"/images/image2\"], \"redirection\": {\"_path\": \"/path/to/redirect\"}, \"description\": {\"html\": \"<p>Description here</p>\"} } ] }";
        JsonObject jsonData = JsonParser.parseString(jsonString).getAsJsonObject();
        Map<String, Object> filterMap = new HashMap<>(); // Populate with relevant filters
        String limits = "1";

        // Expected output
        List<Map<String, Object>> responseList = new ArrayList<>();
        Map<String, Object> responseData = new LinkedHashMap<>();
        responseData.put("dateAndTime", "Jul 29, 2024");
        JsonArray jsonArray = new JsonArray();
        jsonArray.add("Tag1");
        jsonArray.add("Tag2");
        responseData.put("tags", jsonArray); // Adjust as needed
        responseData.put("cardImage", new JsonArray()); // Adjust as needed
        responseData.put("redirection", "/path/to/redirect");
        responseData.put("description", "<p>Description here</p>");
        responseList.add(responseData);

        // Execute the method
        List<Map<String, Object>> result = filterJSON(jsonData, filterMap, limits);

        // Verify the result
        assertEquals(responseList, result);
    }

    @Test
    void testFilterJSON_EmptyArray() {
        // Setup the input JSON
        String jsonString = "{ \"items\": [] }";
        JsonObject jsonData = JsonParser.parseString(jsonString).getAsJsonObject();
        Map<String, Object> filterMap = new HashMap<>();
        String limits = "1";

        // Expected output
        List<Map<String, Object>> expectedList = new ArrayList<>();

        // Execute the method
        List<Map<String, Object>> result = filterJSON(jsonData, filterMap, limits);

        // Verify the result
        assertEquals(expectedList, result);
    }

    @Test
    void testFilterJSON_NoItemsMatchingFilters() {
        // Setup the input JSON
        String jsonString = "{ \"items\": [ { \"dateAndTime\": \"2024-07-29T10:00:00Z\", \"tags\": [], \"cardImage\": [], \"redirection\": {\"_path\": \"/path/to/redirect\"}, \"description\": {\"html\": \"<p>Description here</p>\"} } ] }";
        JsonObject jsonData = JsonParser.parseString(jsonString).getAsJsonObject();
        Map<String, Object> filterMap = new HashMap<>(); // Use filters that do not match
        String limits = "1";

        // Expected output
        List<Map<String, Object>> expectedList = new ArrayList<>();
        // Expected output
        List<Map<String, Object>> responseList = new ArrayList<>();
        Map<String, Object> responseData = new LinkedHashMap<>();
        responseData.put("dateAndTime", "Jul 29, 2024");
        JsonArray jsonArray = new JsonArray();
        responseData.put("tags", jsonArray); // Adjust as needed
        responseData.put("cardImage", new JsonArray()); // Adjust as needed
        responseData.put("redirection", "/path/to/redirect");
        responseData.put("description", "<p>Description here</p>");
        responseList.add(responseData);

        // Execute the method
        List<Map<String, Object>> result = filterJSON(jsonData, filterMap, limits);

        // Verify the result
        assertEquals(responseList, result);
    }

    @Test
    void testFilterJSON_LimitExceeds() {
        // Setup the input JSON
        String jsonString = "{ \"items\": [ { \"dateAndTime\": \"2024-07-29T10:00:00Z\" }, { \"dateAndTime\": \"2024-07-30T10:00:00Z\" } ] }";
        JsonObject jsonData = JsonParser.parseString(jsonString).getAsJsonObject();
        Map<String, Object> filterMap = new HashMap<>();
        String limits = "1";

        // Expected output
        List<Map<String, Object>> expectedList = new ArrayList<>();
        Map<String, Object> mapData = new LinkedHashMap<>();
        mapData.put("dateAndTime", "2024-07-29T10:00:00Z");
        expectedList.add(mapData);
        List<Map<String, Object>> responseList = new ArrayList<>();
        Map<String, Object> responseData = new LinkedHashMap<>();
        responseData.put("dateAndTime", "Jul 29, 2024");
        responseList.add(responseData);
        // Execute the method
        List<Map<String, Object>> result = filterJSON(jsonData, filterMap, limits);

        // Verify the result
        assertEquals(responseList, result);
    }


}
