package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class DataSourceValueMapTest {

    private DataSourceValueMap dataSourceValueMap;

    @BeforeEach
    void setUp() {
        dataSourceValueMap = new DataSourceValueMap();
    }

    @Test
    void testGetAndSetValue() {
        String value = "TestValue";
        dataSourceValueMap.setValue(value);

        assertNotNull(dataSourceValueMap.getValue());
        assertEquals(value, dataSourceValueMap.getValue());
    }

    @Test
    void testGetAndSetText() {
        String text = "TestText";
        dataSourceValueMap.setText(text);

        assertNotNull(dataSourceValueMap.getText());
        assertEquals(text, dataSourceValueMap.getText());
    }
}