package com.hdfcbank.pws.core.service.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.FragmentData;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.CalculatorServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.Test;

import javax.jcr.Session;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.*;
@ExtendWith({ AemContextExtension.class, MockitoExtension.class })
class CalculatorServiceImplTest {
    @InjectMocks
    CalculatorServiceImpl calculatorService;
    @Mock
    ResourceHelper resourceHelper;
    @Test
    void testStoreCSVDataContentFragment_ValidPathWithStringArrays() {
        // Setup
        String rootPath = "/content/dam/test-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);

        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(rootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);
        when(mockResolver.isLive()).thenReturn(true);

        // Mock elements and values
        ContentElement element1 = mock(ContentElement.class);
        ContentElement element2 = mock(ContentElement.class);
        FragmentData fragmentData1 = mock(FragmentData.class);
        FragmentData fragmentData2 = mock(FragmentData.class);

        when(mockFragment.getElements()).thenReturn(Arrays.asList(element1, element2).iterator());

        when(element1.getName()).thenReturn("field1");
        when(element1.getValue()).thenReturn(fragmentData1);
        when(fragmentData1.getValue()).thenReturn(new String[]{"value1", "value2"});

        when(element2.getName()).thenReturn("field2");
        when(element2.getValue()).thenReturn(fragmentData2);
        when(fragmentData2.getValue()).thenReturn(new String[]{"value3", "value4"});

        // Execute
        Map<String, List<String>> result = calculatorService.storeCSVDataContentFragment(rootPath);

        // Verify
        assertEquals(2, result.size());
        assertEquals(Arrays.asList("value1", "value2"), result.get("field1"));
        assertEquals(Arrays.asList("value3", "value4"), result.get("field2"));

        verify(mockResolver).close();
    }
    @Test
    void testStoreCSVDataContentFragment_EmptyPath() {
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        // Execute
        Map<String, List<String>> result = calculatorService.storeCSVDataContentFragment("");
        // Verify
        assertTrue(result.isEmpty());
    }
    @Test
    void testStoreCSVDataContentFragment_ResourceNotFound() {
        // Setup
        String rootPath = "/content/dam/nonexistent";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(rootPath)).thenReturn(null);

        // Execute
        Map<String, List<String>> result = calculatorService.storeCSVDataContentFragment(rootPath);

        // Verify
        assertTrue(result.isEmpty());
        verify(mockResolver).close();
    }
    @Test
    void testStoreCSVDataContentFragment_NotContentFragment() {
        // Setup
        String rootPath = "/content/dam/regular-resource";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Resource mockResource = mock(Resource.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(rootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(null);

        // Execute
        Map<String, List<String>> result = calculatorService.storeCSVDataContentFragment(rootPath);

        // Verify
        assertTrue(result.isEmpty());
        verify(mockResolver).close();
    }
    @Test
    void testStoreCSVDataContentFragment_NonArrayValues() {
        // Setup
        String rootPath = "/content/dam/test-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Resource mockResource = mock(Resource.class);
        ContentFragment mockFragment = mock(ContentFragment.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(rootPath)).thenReturn(mockResource);
        when(mockResource.adaptTo(ContentFragment.class)).thenReturn(mockFragment);

        // Mock elements with non-array values
        ContentElement element1 = mock(ContentElement.class);
        FragmentData fragmentData1 = mock(FragmentData.class);

        when(mockFragment.getElements()).thenReturn(Arrays.asList(element1).iterator());
        when(element1.getName()).thenReturn("field1");
        when(element1.getValue()).thenReturn(fragmentData1);
        when(fragmentData1.getValue()).thenReturn("singleValue"); // Not an array

        // Execute
        Map<String, List<String>> result = calculatorService.storeCSVDataContentFragment(rootPath);

        // Verify
        assertTrue(result.isEmpty());
        verify(mockResolver).close();
    }
    @Test
    void testStoreCSVDataContentFragment_ExceptionHandling() {
        // Setup
        String rootPath = "/content/dam/test-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(rootPath)).thenThrow(new RuntimeException("Test exception"));

        // Execute
        Map<String, List<String>> result = calculatorService.storeCSVDataContentFragment(rootPath);

        // Verify
        assertTrue(result.isEmpty());
        verify(mockResolver).close();

    }
    @Test
    void testStoreCSVDataContentFragment_ResourceCleanup() {
        // Setup
        String rootPath = "/content/dam/test-fragment";
        ResourceResolver mockResolver = mock(ResourceResolver.class);
        Session mockSession = mock(Session.class);
        when(mockResolver.isLive()).thenReturn(true);
        when(resourceHelper.getResourceResolver()).thenReturn(mockResolver);
        when(mockResolver.getResource(anyString())).thenReturn(null);
        when(mockResolver.adaptTo(Session.class)).thenReturn(mockSession);
        when(mockResolver.isLive()).thenReturn(true);
        when(mockSession.isLive()).thenReturn(true);

        // Execute
        calculatorService.storeCSVDataContentFragment(rootPath);

        // Verify resources are closed
        verify(mockResolver).close();
        verify(mockSession).logout();
    }
}
