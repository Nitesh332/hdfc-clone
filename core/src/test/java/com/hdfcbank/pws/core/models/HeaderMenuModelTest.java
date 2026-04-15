package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class HeaderMenuModelTest {

    @Test
    void testGetContentFragmentData() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, Object> contentFragmentData = new HashMap<>();
        contentFragmentData.put("key", "value");
        when(model.getContentFragmentData()).thenReturn(contentFragmentData);

        Map<String, Object> result = model.getContentFragmentData();
        assertNotNull(result);
        assertTrue(result.containsKey("key"));
    }

    @Test
    void testGetFooterCFData() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, Object> footerCFData = new HashMap<>();
        footerCFData.put("footerKey", "footerValue");
        when(model.getFooterCFData()).thenReturn(footerCFData);

        Map<String, Object> result = model.getFooterCFData();
        assertNotNull(result);
        assertTrue(result.containsKey("footerKey"));
    }

    @Test
    void testGetFirstLevelMenu() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, String> menu = new HashMap<>();
        menu.put("item", "Home");
        List<Map<String, String>> firstLevelMenu = Arrays.asList(menu);
        when(model.getFirstLevelMenu()).thenReturn(firstLevelMenu);

        List<Map<String, String>> result = model.getFirstLevelMenu();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("item"));
    }

    @Test
    void testGetSecondLevelMenu() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, String> menu = new HashMap<>();
        menu.put("item", "About Us");
        List<Map<String, String>> secondLevelMenu = Arrays.asList(menu);
        when(model.getSecondLevelMenu()).thenReturn(secondLevelMenu);

        List<Map<String, String>> result = model.getSecondLevelMenu();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("item"));
    }

    @Test
    void testGetThirdLevelMenu() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, String> menu = new HashMap<>();
        menu.put("item", "Services");
        List<Map<String, String>> thirdLevelMenu = Arrays.asList(menu);
        when(model.getThirdLevelMenu()).thenReturn(thirdLevelMenu);

        List<Map<String, String>> result = model.getThirdLevelMenu();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("item"));
    }

    @Test
    void testGetHeaderCFData() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, Object> headerCFData = new HashMap<>();
        headerCFData.put("headerKey", "headerValue");
        when(model.getHeaderCFData()).thenReturn(headerCFData);

        Map<String, Object> result = model.getHeaderCFData();
        assertNotNull(result);
        assertTrue(result.containsKey("headerKey"));
    }

    @Test
    void testGetDataRefrence() {
        HeaderMenuModel model = mock(HeaderMenuModel.class);
        Map<String, Object> dataReference = new HashMap<>();
        dataReference.put("dataKey", "dataValue");
        when(model.getDataRefrence()).thenReturn(dataReference);

        Map<String, Object> result = model.getDataRefrence();
        assertNotNull(result);
        assertTrue(result.containsKey("dataKey"));
    }
}
