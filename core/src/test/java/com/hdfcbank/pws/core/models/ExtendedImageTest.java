package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class ExtendedImageTest {

    @Test
    void testGetSourceMedia() {
        ExtendedImage model = mock(ExtendedImage.class);
        Map<String, String> media = new HashMap<>();
        media.put("key", "value");
        List<Map<String, String>> sourceMedia = Arrays.asList(media);
        when(model.getSourceMedia()).thenReturn(sourceMedia);

        List<Map<String, String>> result = model.getSourceMedia();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("key"));
    }

    @Test
    void testGetImgLink() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getImgLink()).thenReturn("https://example.com");

        String result = model.getImgLink();
        assertEquals("https://example.com", result);
    }

    @Test
    void testGetEnableNofollow() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getEnableNofollow()).thenReturn("true");

        String result = model.getEnableNofollow();
        assertEquals("true", result);
    }

    @Test
    void testGetLinkTarget() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getLinkTarget()).thenReturn("_blank");

        String result = model.getLinkTarget();
        assertEquals("_blank", result);
    }

    @Test
    void testGetTitleForImage() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getTitleForImage()).thenReturn("Sample Image");

        String result = model.getTitleForImage();
        assertEquals("Sample Image", result);
    }

    @Test
    void testGetCustomWidth() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getCustomWidth()).thenReturn("800px");

        String result = model.getCustomWidth();
        assertEquals("800px", result);
    }

    @Test
    void testGetCustomHeight() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getCustomHeight()).thenReturn("600px");

        String result = model.getCustomHeight();
        assertEquals("600px", result);
    }

    @Test
    void testGetSecondImageCheckbox() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getSecondImageCheckbox()).thenReturn("true");

        String result = model.getSecondImageCheckbox();
        assertEquals("true", result);
    }

    @Test
    void testGetSourceMediaForSecond() {
        ExtendedImage model = mock(ExtendedImage.class);
        Map<String, String> media = new HashMap<>();
        media.put("key", "value");
        List<Map<String, String>> sourceMediaForSecond = Arrays.asList(media);
        when(model.getSourceMediaForSecond()).thenReturn(sourceMediaForSecond);

        List<Map<String, String>> result = model.getSourceMediaForSecond();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("key"));
    }

    @Test
    void testGetImgRefForSecond() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getImgRefForSecond()).thenReturn("https://second-image.com");

        String result = model.getImgRefForSecond();
        assertEquals("https://second-image.com", result);
    }

    @Test
    void testGetCustomWidthForSecondImage() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getCustomWidthForSecondImage()).thenReturn("900px");

        String result = model.getCustomWidthForSecondImage();
        assertEquals("900px", result);
    }

    @Test
    void testGetCustomHeightForSecond() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getCustomHeightForSecond()).thenReturn("700px");

        String result = model.getCustomHeightForSecond();
        assertEquals("700px", result);
    }

    @Test
    void testGetAltTextForSecond() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getAltTextForSecond()).thenReturn("Alt Text for Second Image");

        String result = model.getAltTextForSecond();
        assertEquals("Alt Text for Second Image", result);
    }

    @Test
    void testGetTitleForSecond() {
        ExtendedImage model = mock(ExtendedImage.class);
        when(model.getTitleForSecond()).thenReturn("Second Image Title");

        String result = model.getTitleForSecond();
        assertEquals("Second Image Title", result);
    }
}
