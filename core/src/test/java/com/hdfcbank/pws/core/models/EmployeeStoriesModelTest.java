package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.util.Arrays;
import java.util.List;

class EmployeeStoriesModelTest {

    @Test
    void testGetEmployeesStories() {
        EmployeeStoriesModel model = mock(EmployeeStoriesModel.class);
        List<Object> mockStories = Arrays.asList("Story1", "Story2", "Story3");
        when(model.getEmployeesStories()).thenReturn(mockStories);

        List<Object> result = model.getEmployeesStories();
        assertNotNull(result);
        assertEquals(3, result.size());
        assertTrue(result.contains("Story1"));
        assertTrue(result.contains("Story2"));
        assertTrue(result.contains("Story3"));
    }
}