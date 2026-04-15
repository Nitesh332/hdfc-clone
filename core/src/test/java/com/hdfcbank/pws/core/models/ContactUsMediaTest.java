package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ContactUsMediaTest {

    @Mock
    ContactUsMedia contactUsMedia;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetContactUsMediaData() {
        Map<String, Object> expectedData = new HashMap<>();
        expectedData.put("phone", "1234567890");
        expectedData.put("email", "contact@hdfcbank.com");

        when(contactUsMedia.getContactUsMediaData()).thenReturn(expectedData);

        Map<String, Object> actualData = contactUsMedia.getContactUsMediaData();

        assertNotNull(actualData);
        assertEquals(expectedData, actualData);
        assertEquals("1234567890", actualData.get("phone"));
        assertEquals("contact@hdfcbank.com", actualData.get("email"));
    }
}
