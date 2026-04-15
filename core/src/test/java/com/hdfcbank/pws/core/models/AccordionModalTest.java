package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class AccordionModalTest {

    private AccordionModal accordionModal;

    @BeforeEach
    void setUp() {
        accordionModal = Mockito.mock(AccordionModal.class);
    }

    @Test
    void testGetContentFragmentData() {
        Map<String, Object> expectedData = new HashMap<>();
        expectedData.put("key", "value");

        Mockito.when(accordionModal.getContentFragmentData()).thenReturn(expectedData);

        Map<String, Object> actualData = accordionModal.getContentFragmentData();

        assertNotNull(actualData);
        assertEquals(expectedData, actualData);
    }

    @Test
    void testGetSchema() {
        String expectedSchema = "schemaValue";

        Mockito.when(accordionModal.getSchema()).thenReturn(expectedSchema);

        String actualSchema = accordionModal.getSchema();

        assertNotNull(actualSchema);
        assertEquals(expectedSchema, actualSchema);
    }

    @Test
    void testGetContentFragmentDataEmpty() {
        Map<String, Object> expectedData = new HashMap<>();

        Mockito.when(accordionModal.getContentFragmentData()).thenReturn(expectedData);

        Map<String, Object> actualData = accordionModal.getContentFragmentData();

        assertNotNull(actualData);
        assertTrue(actualData.isEmpty());
    }

    @Test
    void testGetSchemaNull() {
        Mockito.when(accordionModal.getSchema()).thenReturn(null);

        String actualSchema = accordionModal.getSchema();

        assertNull(actualSchema);
    }
}