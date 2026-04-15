package com.hdfcbank.pws.core.models;

import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CAConfigModelTest {

    @Mock
    CAConfigModel caConfigModel;

    @Mock
    Resource caResource;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetCAProperties() {
        Map<String, Object> caProperty = mock(Map.class);
        when(caConfigModel.getCAProperties()).thenReturn(Arrays.asList(caProperty));

        List<Map<String, Object>> properties = caConfigModel.getCAProperties();

        assertNotNull(properties);
        assertEquals(1, properties.size());
        assertEquals(caProperty, properties.get(0));
    }

    @Test
    void testGetCAResource() {
        when(caConfigModel.getCAResource()).thenReturn(caResource);

        Resource resource = caConfigModel.getCAResource();

        assertNotNull(resource);
        assertEquals(caResource, resource);
    }

    @Test
    void testGetCAPageProperties() {
        Map<String, Object> pageProperty = mock(Map.class);
        when(caConfigModel.getCAPageProperties()).thenReturn(Arrays.asList(pageProperty));

        List<Map<String, Object>> pageProperties = caConfigModel.getCAPageProperties();

        assertNotNull(pageProperties);
        assertEquals(1, pageProperties.size());
        assertEquals(pageProperty, pageProperties.get(0));
    }

    @Test
    void testGetCACurrentStyle() {
        Map<String, Object> style = mock(Map.class);
        when(caConfigModel.getCACurrentStyle()).thenReturn(Arrays.asList(style));

        List<Map<String, Object>> currentStyles = caConfigModel.getCACurrentStyle();

        assertNotNull(currentStyles);
        assertEquals(1, currentStyles.size());
        assertEquals(style, currentStyles.get(0));
    }

    @Test
    void testGetCAInheritedPageProperties() {
        Map<String, Object> inheritedPageProperty = mock(Map.class);
        when(caConfigModel.getCAInheritedPageProperties()).thenReturn(Arrays.asList(inheritedPageProperty));

        List<Map<String, Object>> inheritedPageProperties = caConfigModel.getCAInheritedPageProperties();

        assertNotNull(inheritedPageProperties);
        assertEquals(1, inheritedPageProperties.size());
        assertEquals(inheritedPageProperty, inheritedPageProperties.get(0));
    }

    @Test
    void testGetCAPropertiesEmpty() {
        when(caConfigModel.getCAProperties()).thenReturn(Collections.emptyList());

        List<Map<String, Object>> properties = caConfigModel.getCAProperties();

        assertNotNull(properties);
        assertTrue(properties.isEmpty());
    }
}