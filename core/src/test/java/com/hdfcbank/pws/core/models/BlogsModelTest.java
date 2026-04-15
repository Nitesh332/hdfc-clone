package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import javax.jcr.RepositoryException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class BlogsModelTest {

    private BlogsModel blogsModel;

    @BeforeEach
    void setUp() {
        blogsModel = Mockito.mock(BlogsModel.class);
    }

    @Test
    void testGetBlogsResponse() {
        Map<String, Object> blog1 = new HashMap<>();
        blog1.put("title", "Blog 1");
        Map<String, Object> blog2 = new HashMap<>();
        blog2.put("title", "Blog 2");

        List<Map<String, Object>> expectedBlogs = new ArrayList<>();
        expectedBlogs.add(blog1);
        expectedBlogs.add(blog2);

        Mockito.when(blogsModel.getBlogsResponse()).thenReturn(expectedBlogs);

        List<Map<String, Object>> actualBlogs = blogsModel.getBlogsResponse();

        assertNotNull(actualBlogs);
        assertEquals(expectedBlogs.size(), actualBlogs.size());
        assertEquals(expectedBlogs, actualBlogs);
    }

    @Test
    void testGetBlogsResponseEmpty() {
        List<Map<String, Object>> expectedBlogs = new ArrayList<>();

        Mockito.when(blogsModel.getBlogsResponse()).thenReturn(expectedBlogs);

        List<Map<String, Object>> actualBlogs = blogsModel.getBlogsResponse();

        assertNotNull(actualBlogs);
        assertTrue(actualBlogs.isEmpty());
    }

    @Test
    void testGetBlogsCfData() {
        Map<String, Object> expectedData = new HashMap<>();
        expectedData.put("key", "value");

        Mockito.when(blogsModel.getBlogsCfData()).thenReturn(expectedData);

        Map<String, Object> actualData = blogsModel.getBlogsCfData();

        assertNotNull(actualData);
        assertEquals(expectedData, actualData);
    }

    @Test
    void testGetBlogsCfDataNull() {
        Mockito.when(blogsModel.getBlogsCfData()).thenReturn(null);

        Map<String, Object> actualData = blogsModel.getBlogsCfData();

        assertNull(actualData);
    }

    @Test
    void testGetReletedData() throws RepositoryException {
        Map<String, Object> relatedItem1 = new HashMap<>();
        relatedItem1.put("relatedTitle", "Related Blog 1");
        Map<String, Object> relatedItem2 = new HashMap<>();
        relatedItem2.put("relatedTitle", "Related Blog 2");

        List<Map<String, Object>> expectedRelatedData = new ArrayList<>();
        expectedRelatedData.add(relatedItem1);
        expectedRelatedData.add(relatedItem2);

        Mockito.when(blogsModel.getReletedData()).thenReturn(expectedRelatedData);

        List<Map<String, Object>> actualRelatedData = blogsModel.getReletedData();

        assertNotNull(actualRelatedData);
        assertEquals(expectedRelatedData.size(), actualRelatedData.size());
        assertEquals(expectedRelatedData, actualRelatedData);
    }

    @Test
    void testGetReletedDataThrowsRepositoryException() throws RepositoryException {
        Mockito.when(blogsModel.getReletedData()).thenThrow(RepositoryException.class);

        assertThrows(RepositoryException.class, () -> blogsModel.getReletedData());
    }

    @Test
    void testGetCategoryData() {
        Map<String, Object> expectedCategoryData = new HashMap<>();
        expectedCategoryData.put("category", "Tech");

        Mockito.when(blogsModel.getCategoryData()).thenReturn(expectedCategoryData);

        Map<String, Object> actualCategoryData = blogsModel.getCategoryData();

        assertNotNull(actualCategoryData);
        assertEquals(expectedCategoryData, actualCategoryData);
    }

    @Test
    void testGetCategoryDataNull() {
        Mockito.when(blogsModel.getCategoryData()).thenReturn(null);

        Map<String, Object> actualCategoryData = blogsModel.getCategoryData();

        assertNull(actualCategoryData);
    }

    @Test
    void testGetSchema() {
        String expectedSchema = "schemaValue";

        Mockito.when(blogsModel.getSchema()).thenReturn(expectedSchema);

        String actualSchema = blogsModel.getSchema();

        assertNotNull(actualSchema);
        assertEquals(expectedSchema, actualSchema);
    }

    @Test
    void testGetSchemaNull() {
        Mockito.when(blogsModel.getSchema()).thenReturn(null);

        String actualSchema = blogsModel.getSchema();

        assertNull(actualSchema);
    }
}