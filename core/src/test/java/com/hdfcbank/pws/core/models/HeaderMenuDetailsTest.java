package com.hdfcbank.pws.core.models;

import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.List;
import java.util.Map;

import static com.hdfcbank.pws.core.models.impl.HeaderMenuModelImpl.convertStringToListOfMap;
import static org.junit.jupiter.api.Assertions.assertEquals;

@ExtendWith(AemContextExtension.class)
 class HeaderMenuDetailsTest {
    @Test
     void testConvertStringToListOfMap() {
        // Test string with multiple map elements
        String str1 = "{key1=value1, key2=value2}, {key3=value3, key4=value4}";

        // Call the method under test
        List<Map<String, String>> result1 = convertStringToListOfMap(str1);

        // Assert the result
        assertEquals(2, result1.size());

        // Assert the first map
        Map<String, String> map1 = result1.get(0);
        assertEquals("value1", map1.get("key1"));
        assertEquals("value2", map1.get("key2"));

        // Assert the second map
        Map<String, String> map2 = result1.get(1);
        assertEquals("value3", map2.get("key3"));
        assertEquals("value4", map2.get("key4"));

        // Test string with single map element
        String str2 = "{key1=value1, key2=value2}";

        // Call the method under test
        List<Map<String, String>> result2 = convertStringToListOfMap(str2);

        // Assert the result
        assertEquals(1, result2.size());

        // Assert the single map
        Map<String, String> map3 = result2.get(0);
        assertEquals("value1", map3.get("key1"));
        assertEquals("value2", map3.get("key2"));

        // Test empty string
        String str3 = "";

        // Call the method under test
        List<Map<String, String>> result3 = convertStringToListOfMap(str3);

        // Assert the result
        assertEquals(1, result3.size());
    }
}
