package com.hdfcbank.pws.core.models;

import com.adobe.granite.ui.components.ds.DataSource;
import com.adobe.granite.ui.components.ds.SimpleDataSource;
import com.day.cq.commons.jcr.JcrConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;


import javax.jcr.*;

import static org.mockito.Mockito.*;

import static org.junit.jupiter.api.Assertions.*;

class BlogsSectionModelTest {
    public static String REFERENCE="reference";
    public static String CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS="/content/cq:tags/hdfc-bank-pws/blogs/category";

    @Mock
    SlingHttpServletRequest request;

    @Mock
    ResourceResolver resourceResolver;

    @Mock
    Session session;

    @Mock
    Resource resource;

    @Mock
    ValueMap valueMap;

    @Mock
    Node node;

    @Mock
    NodeIterator nodeIterator;

    @InjectMocks
    BlogsSectionModel blogsSectionModel;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        valueMap = mock(ValueMap.class);
        when(request.getAttribute("pageProperties")).thenReturn(valueMap);
        when(valueMap.get(REFERENCE)).thenReturn(CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS);
    }

    @Test
    void testInit() throws RepositoryException {
        ValueMap pageProperties = mock(ValueMap.class);
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(pageProperties.get(REFERENCE)).thenReturn(CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true, false);
        Node mockNode = mock(Node.class);
        when(nodeIterator.nextNode()).thenReturn(mockNode);
        when(mockNode.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(mockNode.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("Blog Category");

        blogsSectionModel.init();

        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        verify(request).setAttribute(eq(DataSource.class.getName()), captor.capture());
        DataSource dataSource = captor.getValue();

        assertNotNull(dataSource);
        assertTrue(dataSource instanceof SimpleDataSource);
    }

    @Test
    void testInitWithoutReference() throws RepositoryException {
        ValueMap pageProperties = mock(ValueMap.class);
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(pageProperties.get(REFERENCE)).thenReturn(null);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true, false);
        Node mockNode = mock(Node.class);
        when(nodeIterator.nextNode()).thenReturn(mockNode);
        when(mockNode.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(mockNode.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("Blog Category");

        blogsSectionModel.init();

        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        verify(request).setAttribute(eq(DataSource.class.getName()), captor.capture());
        DataSource dataSource = captor.getValue();

        assertNotNull(dataSource);
        assertTrue(dataSource instanceof SimpleDataSource);
    }

    @Test
    void testInitWithEmptyResource() {
        ValueMap pageProperties = mock(ValueMap.class);
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(pageProperties.get(REFERENCE)).thenReturn(CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS);
        when(resourceResolver.getResource(anyString())).thenReturn(null);

        blogsSectionModel.init();
        verify(request, never()).setAttribute(anyString(), any());
    }
}