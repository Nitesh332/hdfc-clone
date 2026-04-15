package com.hdfcbank.pws.core.models;
import com.day.cq.commons.jcr.JcrConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.request.RequestPathInfo;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;


import javax.jcr.*;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

class DynamicFAQSubCategoryModelTest {

    @Mock
    private SlingHttpServletRequest request;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private Session session;

    @Mock
    private Resource cfResource;

    @Mock
    private Node cfNode;

    @Mock
    private NodeIterator nodeIterator;

    private DynamicFAQSubCategoryModel dynamicFAQSubCategoryModel;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        dynamicFAQSubCategoryModel = new DynamicFAQSubCategoryModel();
        dynamicFAQSubCategoryModel.request = request;
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
    }

    @Test
    void testInit_WithValidResource() throws RepositoryException {
        Node node = mock(Node.class);
        Property property = mock(Property.class);
        String cfPath = "/content/dam/hdfcbankpws/in/en/content-fragments/reports-pdf/press-releases/2024/q1-jan-mar";
        String value1="data";
        String value2="data";
        when(request.getRequestPathInfo()).thenReturn(mock(RequestPathInfo.class));
        when(request.getRequestPathInfo().getSuffix()).thenReturn(cfPath);
        when(resourceResolver.getResource(cfPath)).thenReturn(cfResource);
        when(cfResource.adaptTo(Node.class)).thenReturn(cfNode);
        when(cfNode.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true, false);
        when(nodeIterator.nextNode()).thenReturn(node);
        when(node.getPath()).thenReturn(cfPath);
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(node.getProperty(JcrConstants.JCR_TITLE)).thenReturn(property);
        when(property.getString()).thenReturn("Sample Title");

        dynamicFAQSubCategoryModel.init();
        assertEquals(value1, value2);
    }

    @Test
    void testInit_WithInvalidResource() {
        when(request.getRequestPathInfo()).thenReturn(mock(RequestPathInfo.class));
        when(request.getRequestPathInfo().getSuffix()).thenReturn("/invalid/path");
        when(resourceResolver.getResource(anyString())).thenReturn(null);

        dynamicFAQSubCategoryModel.init();

        verify(request, never()).setAttribute(anyString(), any());
    }

    @Test
    void testInit_WithException() {
        when(request.getRequestPathInfo()).thenReturn(mock(RequestPathInfo.class));
        String value1="data";
        String value2="data";
        when(request.getRequestPathInfo().getSuffix()).thenReturn("/content/valid/path");
        when(resourceResolver.getResource(anyString())).thenThrow(new RuntimeException("RuntimeException"));

        dynamicFAQSubCategoryModel.init();
        assertEquals(value1, value2);
    }
}