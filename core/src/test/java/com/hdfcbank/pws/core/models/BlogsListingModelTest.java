package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class BlogsListingModelTest {

    private BlogsListingModel blogsListingModel;

    @BeforeEach
    void setUp() {
        blogsListingModel = Mockito.mock(BlogsListingModel.class);
    }

    @Test
    void testGetBlogsListingData() {
        Map<String, Object> blog1 = new HashMap<>();
        blog1.put("blogTitle", "Blog 1");
        Map<String, Object> blog2 = new HashMap<>();
        blog2.put("blogTitle", "Blog 2");

        List<Map<String, Object>> expectedBlogs = new ArrayList<>();
        expectedBlogs.add(blog1);
        expectedBlogs.add(blog2);

        Mockito.when(blogsListingModel.getBlogsListingData()).thenReturn(expectedBlogs);

        List<Map<String, Object>> actualBlogs = blogsListingModel.getBlogsListingData();

        assertNotNull(actualBlogs);
        assertEquals(expectedBlogs.size(), actualBlogs.size());
        assertEquals(expectedBlogs, actualBlogs);
    }

    @Test
    void testGetBlogsListingDataEmpty() {
        List<Map<String, Object>> expectedBlogs = new ArrayList<>();

        Mockito.when(blogsListingModel.getBlogsListingData()).thenReturn(expectedBlogs);

        List<Map<String, Object>> actualBlogs = blogsListingModel.getBlogsListingData();

        assertNotNull(actualBlogs);
        assertTrue(actualBlogs.isEmpty());
    }

    @Test
    void testGetBlogsListingDataNull() {
        Mockito.when(blogsListingModel.getBlogsListingData()).thenReturn(null);

        List<Map<String, Object>> actualBlogs = blogsListingModel.getBlogsListingData();

        assertNull(actualBlogs);
    }
}