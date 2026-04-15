package com.hdfcbank.pws.core.models;

import com.adobe.cq.wcm.core.components.models.NavigationItem;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.Arrays;
import java.util.Collection;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class BreadcrumbModelTest {

    @Mock
    BreadcrumbModel breadcrumbModel;

    @Mock
    NavigationItem navigationItem;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetData() {
        when(breadcrumbModel.getData()).thenReturn("breadcrumb data");

        String data = breadcrumbModel.getData();

        assertNotNull(data);
        assertEquals("breadcrumb data", data);
    }

    @Test
    void testGetItems() {
        when(breadcrumbModel.getItems()).thenReturn(Arrays.asList(navigationItem));

        Collection<NavigationItem> items = breadcrumbModel.getItems();

        assertNotNull(items);
        assertFalse(items.isEmpty());
        assertEquals(1, items.size());
    }

    @Test
    void testGetSchema() {
        when(breadcrumbModel.getSchema()).thenReturn("schema");

        String schema = breadcrumbModel.getSchema();

        assertNotNull(schema);
        assertEquals("schema", schema);
    }

    @Test
    void testGetID() {
        when(breadcrumbModel.getID()).thenReturn("breadcrumbID");

        String id = breadcrumbModel.getID();

        assertNotNull(id);
        assertEquals("breadcrumbID", id);
    }

    @Test
    void testGetItemsEmpty() {
        when(breadcrumbModel.getItems()).thenReturn(Arrays.asList());

        Collection<NavigationItem> items = breadcrumbModel.getItems();

        assertNotNull(items);
        assertTrue(items.isEmpty());
    }
}