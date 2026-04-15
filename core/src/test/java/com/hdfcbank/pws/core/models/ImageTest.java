package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class ImageTest {

    @Test
    void testGetLinkTarget() {
        Image image = mock(Image.class);
        when(image.getLinkTarget()).thenReturn("_blank");

        String result = image.getLinkTarget();
        assertEquals("_blank", result);
    }

    @Test
    void testGetLinkURL() {
        Image image = mock(Image.class);
        when(image.getLinkURL()).thenReturn("https://example.com");

        String result = image.getLinkURL();
        assertEquals("https://example.com", result);
    }

    @Test
    void testGetDarkFileReference() {
        Image image = mock(Image.class);
        when(image.getDarkFileReference()).thenReturn("/path/to/dark-image.jpg");

        String result = image.getDarkFileReference();
        assertEquals("/path/to/dark-image.jpg", result);
    }

    @Test
    void testGetAltForDark() {
        Image image = mock(Image.class);
        when(image.getAltForDark()).thenReturn("Dark Image");

        String result = image.getAltForDark();
        assertEquals("Dark Image", result);
    }

    @Test
    void testGetDisableLazyLoadingForDark() {
        Image image = mock(Image.class);
        when(image.getDisableLazyLoadingForDark()).thenReturn("true");

        String result = image.getDisableLazyLoadingForDark();
        assertEquals("true", result);
    }

    @Test
    void testGetWidth() {
        Image image = mock(Image.class);
        when(image.getWidth()).thenReturn("800");

        String result = image.getWidth();
        assertEquals("800", result);
    }

    @Test
    void testGetHeight() {
        Image image = mock(Image.class);
        when(image.getHeight()).thenReturn("600");

        String result = image.getHeight();
        assertEquals("600", result);
    }

    @Test
    void testGetRel() {
        Image image = mock(Image.class);
        when(image.getRel()).thenReturn("noopener");

        String result = image.getRel();
        assertEquals("noopener", result);
    }
}