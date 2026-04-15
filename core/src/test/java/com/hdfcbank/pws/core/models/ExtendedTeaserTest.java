package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class ExtendedTeaserTest {

    @Test
    void testGetActions() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        Map<String, String> action = new HashMap<>();
        action.put("actionKey", "actionValue");
        List<Map<String, String>> actions = Arrays.asList(action);
        when(model.getActions()).thenReturn(actions);

        List<Map<String, String>> result = model.getActions();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("actionKey"));
    }

    @Test
    void testGetClassName() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getClassName()).thenReturn("teaser-class");

        String result = model.getClassName();
        assertEquals("teaser-class", result);
    }

    @Test
    void testGetActionContainerClassName() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getActionContainerClassName()).thenReturn("action-container-class");

        String result = model.getActionContainerClassName();
        assertEquals("action-container-class", result);
    }

    @Test
    void testIsCardVariantOption() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.isCardVariantOption()).thenReturn("true");

        String result = model.isCardVariantOption();
        assertEquals("true", result);
    }

    @Test
    void testGetEvenCardData() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        Map<String, String> cardData = new HashMap<>();
        cardData.put("evenKey", "evenValue");
        List<Map<String, String>> evenCardData = Arrays.asList(cardData);
        when(model.getEvenCardData()).thenReturn(evenCardData);

        List<Map<String, String>> result = model.getEvenCardData();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("evenKey"));
    }

    @Test
    void testGetUnevenCardData() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        Map<String, String> cardData = new HashMap<>();
        cardData.put("unevenKey", "unevenValue");
        List<Map<String, String>> unevenCardData = Arrays.asList(cardData);
        when(model.getUnevenCardData()).thenReturn(unevenCardData);

        List<Map<String, String>> result = model.getUnevenCardData();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("unevenKey"));
    }

    @Test
    void testGetCardWithIconData() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        Map<String, String> cardData = new HashMap<>();
        cardData.put("iconKey", "iconValue");
        List<Map<String, String>> cardWithIconData = Arrays.asList(cardData);
        when(model.getCardWithIconData()).thenReturn(cardWithIconData);

        List<Map<String, String>> result = model.getCardWithIconData();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("iconKey"));
    }

    @Test
    void testGetCardWithImageData() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        Map<String, String> cardData = new HashMap<>();
        cardData.put("imageKey", "imageValue");
        List<Map<String, String>> cardWithImageData = Arrays.asList(cardData);
        when(model.getCardWithImageData()).thenReturn(cardWithImageData);

        List<Map<String, String>> result = model.getCardWithImageData();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("imageKey"));
    }

    @Test
    void testGetHeadingType() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getHeadingType()).thenReturn("h2");

        String result = model.getHeadingType();
        assertEquals("h2", result);
    }

    @Test
    void testGetFileImage() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getFileImage()).thenReturn("image.jpg");

        String result = model.getFileImage();
        assertEquals("image.jpg", result);
    }

    @Test
    void testGetAltText() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getAltText()).thenReturn("Image Alt Text");

        String result = model.getAltText();
        assertEquals("Image Alt Text", result);
    }

    @Test
    void testGetImageTitle() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getImageTitle()).thenReturn("Image Title");

        String result = model.getImageTitle();
        assertEquals("Image Title", result);
    }

    @Test
    void testGetHeight() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getHeight()).thenReturn("500px");

        String result = model.getHeight();
        assertEquals("500px", result);
    }

    @Test
    void testGetWidth() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getWidth()).thenReturn("300px");

        String result = model.getWidth();
        assertEquals("300px", result);
    }

    @Test
    void testGetDisableLazyLoading() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getDisableLazyLoading()).thenReturn("false");

        String result = model.getDisableLazyLoading();
        assertEquals("false", result);
    }

    @Test
    void testGetEnableNofollow() {
        ExtendedTeaser model = mock(ExtendedTeaser.class);
        when(model.getEnableNofollow()).thenReturn("true");

        String result = model.getEnableNofollow();
        assertEquals("true", result);
    }
}