package com.hdfcbank.pws.core.commons;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonPrimitive;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
 class JsonUtilityTest {
    @Test
    void testGetIfJsonObject_NullInput() {
        // Arrange
        JsonElement jsonElement = null;

        // Act
        JsonObject result = JsonUtility.getIfJsonObject.apply(jsonElement);

        // Assert
        assertNotNull(result);
        assertTrue(result.isJsonObject());
    }

    @Test
    void testGetIfJsonObject_JsonObjectInput() {
        // Arrange
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("key", "value");

        // Act
        JsonObject result = JsonUtility.getIfJsonObject.apply(jsonObject);

        // Assert
        assertEquals(jsonObject, result);
    }
    @Test
    void testGetIfJsonObject_JsonPrimitiveInput() {
        // Arrange
        JsonPrimitive jsonPrimitive = new JsonPrimitive("test");

        // Act
        JsonObject result = JsonUtility.getIfJsonObject.apply(jsonPrimitive);

        // Assert
        assertNotNull(result);
        assertTrue(result.isJsonObject());
    }


    @Test
    void testGetIfJsonPrimitive() {
        // Case 1: Input JsonElement is null
        JsonElement nullElement = null;
        JsonPrimitive result1 = JsonUtility.getIfJsonPrimitive.apply(nullElement);
        assertNotNull(result1);
        assertTrue(result1.isJsonPrimitive());
        assertEquals("", result1.getAsString());

        // Case 2: Input JsonElement is JsonPrimitive
        JsonElement primitiveElement = new JsonPrimitive("test");
        JsonPrimitive result2 = JsonUtility.getIfJsonPrimitive.apply(primitiveElement);
        assertNotNull(result2);
        assertTrue(result2.isJsonPrimitive());
        assertEquals("test", result2.getAsString());

        // Case 3: Input JsonElement is JsonArray
        JsonElement arrayElement = new JsonArray();
        JsonPrimitive result3 = JsonUtility.getIfJsonPrimitive.apply(arrayElement);
        assertNotNull(result3);
        assertTrue(result3.isJsonPrimitive());
        assertEquals("", result3.getAsString());
    }

    @Test
    void testGetIfJsonArray() {
        // Case 1: Input JsonElement is null
        JsonElement nullElement = null;
        JsonArray result1 = JsonUtility.getIfJsonArray.apply(nullElement);
        assertNotNull(result1);
        assertTrue(result1.isJsonArray());
        assertEquals(0, result1.size());

        // Case 2: Input JsonElement is JsonArray
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(new JsonPrimitive("value1"));
        jsonArray.add(new JsonPrimitive("value2"));
        JsonElement arrayElement = jsonArray;
        JsonArray result2 = JsonUtility.getIfJsonArray.apply(arrayElement);
        assertNotNull(result2);
        assertTrue(result2.isJsonArray());
        assertEquals(2, result2.size());
        assertEquals("value1", result2.get(0).getAsString());
        assertEquals("value2", result2.get(1).getAsString());

        // Case 3: Input JsonElement is JsonPrimitive
        JsonElement primitiveElement = new JsonPrimitive("test");
        JsonArray result3 = JsonUtility.getIfJsonArray.apply(primitiveElement);
        assertNotNull(result3);
        assertTrue(result3.isJsonArray());
        assertEquals(0, result3.size());
    }

}
