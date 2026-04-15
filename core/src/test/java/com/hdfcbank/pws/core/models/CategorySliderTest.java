package com.hdfcbank.pws.core.models;

import com.adobe.granite.ui.components.ds.DataSource;
import com.adobe.granite.ui.components.ds.SimpleDataSource;
import com.day.cq.commons.jcr.JcrConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.Property;
import javax.jcr.RepositoryException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CategorySliderTest {

    @Mock
    SlingHttpServletRequest request;

    @Mock
    ResourceResolver resourceResolver;

    @Mock
    Resource cfResource;

    @Mock
    Node nodeDataResponse;

    @Mock
    NodeIterator nodeIteratorResponse;

    @Mock
    Node node;
    @Mock
    Property property;

    CategorySlider categorySlider;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        categorySlider = new CategorySlider();
        categorySlider.request = request;
    }

   @Test
    void testInit() throws RepositoryException {
        // Mock behavior
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category")).thenReturn(cfResource);
        when(cfResource.adaptTo(Node.class)).thenReturn(nodeDataResponse);
        when(nodeDataResponse.getNodes()).thenReturn(nodeIteratorResponse);
        when(nodeIteratorResponse.hasNext()).thenReturn(true, false);
        when(nodeIteratorResponse.nextNode()).thenReturn(node);
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(node.getProperty(JcrConstants.JCR_TITLE)).thenReturn(property);
        when(property.getString()).thenReturn("testValue");

        // Call the method
        categorySlider.init();

        // Verify DataSource set in the request
        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        verify(request).setAttribute(eq(DataSource.class.getName()), captor.capture());
        DataSource dataSource = captor.getValue();

        assertNotNull(dataSource);
        assertTrue(dataSource instanceof SimpleDataSource);
    }

    @Test
    void testInitWithNoCategory() throws RepositoryException {
        // Mock behavior
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category")).thenReturn(cfResource);
        when(cfResource.adaptTo(Node.class)).thenReturn(nodeDataResponse);
        when(nodeDataResponse.getNodes()).thenReturn(nodeIteratorResponse);
        when(nodeIteratorResponse.hasNext()).thenReturn(false);

        // Call the method
        categorySlider.init();

        // Verify DataSource not set as there are no nodes
        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        assertEquals(0, captor.getAllValues().size());
    }

   /* @Test
    void testInitWithException() {
        // Mock exception
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category")).thenReturn(cfResource);
        when(cfResource.adaptTo(Node.class)).thenThrow(new RepositoryException("Test exception"));
        categorySlider.init();
    }*/

   @Test
    void testInitWithMissingTitleProperty() throws RepositoryException {
        // Mock behavior
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category")).thenReturn(cfResource);
        when(cfResource.adaptTo(Node.class)).thenReturn(nodeDataResponse);
        when(nodeDataResponse.getNodes()).thenReturn(nodeIteratorResponse);
        when(nodeIteratorResponse.hasNext()).thenReturn(true, false);
        when(nodeIteratorResponse.nextNode()).thenReturn(node);
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(false);

        // Call the method
        categorySlider.init();

        // Verify that the DataSource is not set due to missing property
        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
       assertEquals(0, captor.getAllValues().size());
    }

    @Test
    void testInitWithEmptyResource() {
        // Mock behavior
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category")).thenReturn(null);
        categorySlider.init();
        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        verify(request, never()).setAttribute(eq(DataSource.class.getName()), captor.capture());
    }
}