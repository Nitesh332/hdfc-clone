package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class DynamicFAQModelTest {

    @Mock
    private DynamicFAQModel dynamicFAQModel;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetMediaRoomPdf() {
        // Arrange
        List<Map<String, Object>> expectedMediaRoomPdf = new ArrayList<>();
        Map<String, Object> mediaRoomData = new HashMap<>();
        mediaRoomData.put("title", "PDF Title");
        mediaRoomData.put("link", "http://example.com");
        expectedMediaRoomPdf.add(mediaRoomData);

        when(dynamicFAQModel.getMediaRoomPdf()).thenReturn(expectedMediaRoomPdf);

        // Act
        List<Map<String, Object>> actualMediaRoomPdf = dynamicFAQModel.getMediaRoomPdf();

        // Assert
        assertNotNull(actualMediaRoomPdf);
        assertEquals(1, actualMediaRoomPdf.size());
        assertEquals("PDF Title", actualMediaRoomPdf.get(0).get("title"));
        assertEquals("http://example.com", actualMediaRoomPdf.get(0).get("link"));
    }

    @Test
    void testGetFaqCategoryData() {
        // Arrange
        List<Map<String, Object>> expectedFaqCategoryData = new ArrayList<>();
        Map<String, Object> faqCategoryData = new HashMap<>();
        faqCategoryData.put("category", "Category 1");
        faqCategoryData.put("description", "Category Description");
        expectedFaqCategoryData.add(faqCategoryData);

        when(dynamicFAQModel.getFaqCategoryData()).thenReturn(expectedFaqCategoryData);

        // Act
        List<Map<String, Object>> actualFaqCategoryData = dynamicFAQModel.getFaqCategoryData();

        // Assert
        assertNotNull(actualFaqCategoryData);
        assertEquals(1, actualFaqCategoryData.size());
        assertEquals("Category 1", actualFaqCategoryData.get(0).get("category"));
        assertEquals("Category Description", actualFaqCategoryData.get(0).get("description"));
    }
}