package com.hdfcbank.pws.core.service.impl;
import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.google.gson.JsonArray;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.StaticSitemapServiceImpl;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import javax.jcr.Session;
import java.util.Calendar;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
 class SitemapServiceImplTest {

    @InjectMocks
    private StaticSitemapServiceImpl sitemapService;

    @Mock
    ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private Session session;

    @Mock
    private PageManager pageManager;

    @Mock
    private Page page;

    @Test
     void testGetSitemapDetails_WithValidPages()  {

        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.adaptTo(PageManager.class)).thenReturn(pageManager);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);

        String[] pages = {"https://example.com/sitemap.xml", "https://example.com/about.html"};
        String requestDomain = "https://example.com";

        // Mock the last modified date for a page
        Calendar lastModified = Calendar.getInstance();
        lastModified.set(2023, Calendar.JANUARY, 1);
        when(page.getLastModified()).thenReturn(lastModified);
//        when(page.getProperties()).thenReturn(Map.of("priority", "0.8"));

        // Mock the PageManager behavior
        when(pageManager.getPage(anyString())).thenReturn(page);

        // Execute the method
        JsonArray result = sitemapService.getSitemapDetails(pages, requestDomain);

        // Assertions
        assertNotNull(result);
        assertEquals(2, result.size());

      /*  // Verify first page properties
        JsonObject firstPage = result.get(0).getAsJsonObject();
        assertEquals("https://example.com/sitemap.xml", firstPage.get("pageUrl").getAsString());
        assertEquals("2023-01-01", firstPage.get("lastMod").getAsString());
        assertEquals("0.8", firstPage.get("priority").getAsString());

        // Verify second page properties
        JsonObject secondPage = result.get(1).getAsJsonObject();
        assertEquals("https://example.com/about.html", secondPage.get("pageUrl").getAsString());
        assertEquals("2023-01-01", secondPage.get("lastMod").getAsString());
        assertEquals("0.8", secondPage.get("priority").getAsString());

        // Verify that close and logout are called in the finally block
        verify(session).logout();
        verify(resourceResolver).close();*/
    }
}
