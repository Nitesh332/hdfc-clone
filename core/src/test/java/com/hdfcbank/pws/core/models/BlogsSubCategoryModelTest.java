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

class BlogsSubCategoryModelTest {
    public static String CATEGORY="category";
    public static String CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS_CATEGORY="/content/cq:tags/hdfc-bank-pws/blogs/category";
    public static String REFERENCE="reference";

    @Mock
    SlingHttpServletRequest request;

    @Mock
    ResourceResolver resourceResolver;

    @Mock
    Session session;

    @Mock
    Resource resource;

    @Mock
    ValueMap pageProperties;

    @Mock
    Node node;

    @Mock
    NodeIterator nodeIterator;

    @InjectMocks
    BlogsSubCategoryModel blogsSubCategoryModel;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(request.getAttribute("pageProperties")).thenReturn(pageProperties);
    }

    @Test
    void testInit() throws RepositoryException {
        when(pageProperties.get(REFERENCE)).thenReturn(CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS_CATEGORY);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getProperty(CATEGORY)).thenReturn(mock(Property.class));
        when(node.getProperty(CATEGORY).getString()).thenReturn("testCategory");

        Resource subCategoryResource = mock(Resource.class);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category/testcategory")).thenReturn(subCategoryResource);
        Node subCategoryNode = mock(Node.class);
        when(subCategoryResource.adaptTo(Node.class)).thenReturn(subCategoryNode);
        when(subCategoryNode.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true, false);
        Node mockNode = mock(Node.class);
        when(nodeIterator.nextNode()).thenReturn(mockNode);
        when(mockNode.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(mockNode.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("SubCategory1");

        blogsSubCategoryModel.init();

        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        verify(request).setAttribute(eq(DataSource.class.getName()), captor.capture());
        DataSource dataSource = captor.getValue();

        assertNotNull(dataSource);
        assertTrue(dataSource instanceof SimpleDataSource);
    }

    @Test
    void testInitWithNoReference() throws RepositoryException {
        when(pageProperties.get(REFERENCE)).thenReturn(null);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getProperty(CATEGORY)).thenReturn(mock(Property.class));
        when(node.getProperty(CATEGORY).getString()).thenReturn("testCategory");

        Resource subCategoryResource = mock(Resource.class);
        when(resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category/testcategory")).thenReturn(subCategoryResource);
        Node subCategoryNode = mock(Node.class);
        when(subCategoryResource.adaptTo(Node.class)).thenReturn(subCategoryNode);
        when(subCategoryNode.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true, false);
        Node mockNode = mock(Node.class);
        when(nodeIterator.nextNode()).thenReturn(mockNode);
        when(mockNode.getProperty(JcrConstants.JCR_TITLE)).thenReturn(mock(Property.class));
        when(mockNode.getProperty(JcrConstants.JCR_TITLE).getString()).thenReturn("SubCategory1");

        blogsSubCategoryModel.init();

        ArgumentCaptor<DataSource> captor = ArgumentCaptor.forClass(DataSource.class);
        verify(request).setAttribute(eq(DataSource.class.getName()), captor.capture());
        DataSource dataSource = captor.getValue();

        assertNotNull(dataSource);
        assertTrue(dataSource instanceof SimpleDataSource);
    }

    @Test
    void testInitWithRepositoryException() throws RepositoryException {
        when(pageProperties.get(REFERENCE)).thenReturn(CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS_CATEGORY);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenThrow(new RuntimeException("exception"));

        blogsSubCategoryModel.init();

        verify(request, never()).setAttribute(anyString(), any());
    }

    @Test
    void testInitWithEmptyResource() throws RepositoryException {
        when(pageProperties.get(REFERENCE)).thenReturn(CONTENT_CQ_TAGS_HDFC_BANK_PWS_BLOGS_CATEGORY);
        when(resourceResolver.getResource(anyString())).thenReturn(null);

        blogsSubCategoryModel.init();

        verify(request, never()).setAttribute(anyString(), any());
    }
}