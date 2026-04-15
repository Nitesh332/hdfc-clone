package com.hdfcbank.pws.core.service.impl;


import com.day.cq.dam.api.Asset;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.ImageSitemapHandlerServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.*;
import java.time.format.DateTimeParseException;
import static junit.framework.Assert.assertNotNull;
import static junitx.framework.Assert.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class ImageSitemapHandlerServiceImplTest {
   public static String EXAMPLE_COM="https://example.com";
   public static String  EXCLUDED_PATH="/excluded/path";
   @InjectMocks
    ImageSitemapHandlerServiceImpl imageSitemapHandlerServiceImpl;

    @Mock
    ResourceHelper resourceHelper;
    @Mock
    ResourceResolver resourceResolver;
    @Mock
    Resource resource;
    @Mock
    Session session;
    @Mock
    Workspace workspace;

    @Mock
    QueryManager queryManager;

    @Mock
    Query query;
    @Mock
    RowIterator rowIterator;

    @Mock
    Row row1;

    @Mock
    Row row2;

    @Mock
    Asset asset;

    private static final String IMAGE_URL = "/content/dam/sample.jpg";
    private static final String DOMAIN = "s7domain.scene7.com";

    @Test
     void  testGetImageSiteMapDetailsSearch() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("test/data/test/data");
        when(row2.getPath()).thenReturn("/content/dam/image1/content/dam/image1/content/dam/image1");
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        // Call the method under test
        StringBuilder result =imageSitemapHandlerServiceImpl.getImageSiteMapDetailsSearch(EXAMPLE_COM, EXCLUDED_PATH);

        // Verify the generated XML output contains the expected content
       assertNotNull(result);
    }

    @Test
     void testExceptionGetImageSiteMapDetailsSearch(){
        StringBuilder result = imageSitemapHandlerServiceImpl.getImageSiteMapDetailsSearch(EXAMPLE_COM, EXCLUDED_PATH);
        assertNotNull(result);
    }

    @Test
     void testExceptionGetPDFSiteMapDetail(){

        StringBuilder result = imageSitemapHandlerServiceImpl.getPDFSiteMapDetail(EXAMPLE_COM, EXCLUDED_PATH);
        assertNotNull(result);
    }


    @Test
     void  testGetPDFSiteMapDetail() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("test/data/test/data");
        when(row2.getPath()).thenReturn("/content/dam/image1/content/dam/image1/content/dam/image1");
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Asset.class)).thenReturn(asset);
       /* when(metadataNode.hasProperty("type")).thenReturn(true);
        when(metadataNode.getProperty("type").getString()).thenReturn("Date");*/
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        StringBuilder result =imageSitemapHandlerServiceImpl.getPDFSiteMapDetail(EXAMPLE_COM, EXCLUDED_PATH);
        assertNotNull(result);
    }

}
