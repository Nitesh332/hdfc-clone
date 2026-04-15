package com.hdfcbank.pws.core.service.impl;

import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.StaticSitemapServiceImpl;
import org.apache.sling.api.resource.ResourceResolver;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import javax.jcr.Session;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.anyString;
import static org.mockito.Mockito.when;

class StaticSitemapServiceImplTest {
    public static String PAGE_URL="pageUrl";
    public static String EXAMPLE_COM="https://example.com";
    public static String CONTENT_PAGE1="/content/page1";
    public static String  EXAMPLE_COM1="\"https://example.com/page1.html";
    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resolver;

    @Mock
    private Session session;

    @Mock
    private PageManager pageManager;

    @Mock
    private Page sitemapPage;

    private StaticSitemapServiceImpl staticSitemapService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
        staticSitemapService = new StaticSitemapServiceImpl();
        staticSitemapService.resourceHelper = resourceHelper;
    }

    @Test
    void testGetSitemapDetails_validPages() {
        String[] pages = {EXAMPLE_COM1, "https://example.com/page2.html"};
        when(resourceHelper.getResourceResolver()).thenReturn(resolver);
        when(resolver.adaptTo(Session.class)).thenReturn(session);
        when(resolver.adaptTo(PageManager.class)).thenReturn(pageManager);
        when(pageManager.getPage(CONTENT_PAGE1)).thenReturn(sitemapPage);

        JsonArray result = staticSitemapService.getSitemapDetails(pages, EXAMPLE_COM);

        assertNotNull(result);
        assertEquals(2, result.size());
    }

    @Test
    void testGetSitemapDetails_pageNotFound() {
        String[] pages = {EXAMPLE_COM1};
        when(resourceHelper.getResourceResolver()).thenReturn(resolver);
        when(resolver.adaptTo(Session.class)).thenReturn(session);
        when(resolver.adaptTo(PageManager.class)).thenReturn(pageManager);
        when(pageManager.getPage(CONTENT_PAGE1)).thenReturn(null);

        JsonArray result = staticSitemapService.getSitemapDetails(pages, EXAMPLE_COM);

        assertNotNull(result);
        assertEquals(1, result.size());
        JsonObject pageData = result.get(0).getAsJsonObject();
        assertEquals(EXAMPLE_COM1, pageData.get(PAGE_URL).getAsString());
    }

    @Test
    void testGetSitemapDetails_invalidPageUrl() {
        String[] pages = {EXAMPLE_COM1};
        when(resourceHelper.getResourceResolver()).thenReturn(resolver);
        when(resolver.adaptTo(Session.class)).thenReturn(session);
        when(resolver.adaptTo(PageManager.class)).thenReturn(pageManager);
        when(pageManager.getPage(CONTENT_PAGE1)).thenReturn(sitemapPage);
//        when(sitemapPage.getLastModified()).thenReturn(new java.util.Date());

        JsonArray result = staticSitemapService.getSitemapDetails(pages, "https://invalidurl.com");

        assertNotNull(result);
        assertEquals(1, result.size());
        JsonObject pageData = result.get(0).getAsJsonObject();
        assertEquals(EXAMPLE_COM1, pageData.get(PAGE_URL).getAsString());
    }

    @Test
    void testGetSitemapDetails_runtimeException() {
        String[] pages = {EXAMPLE_COM1};
        when(resourceHelper.getResourceResolver()).thenReturn(resolver);
        when(resolver.adaptTo(Session.class)).thenReturn(session);
        when(resolver.adaptTo(PageManager.class)).thenReturn(pageManager);
        when(pageManager.getPage(anyString())).thenThrow(new RuntimeException("Page not found"));

        JsonArray result = staticSitemapService.getSitemapDetails(pages, EXAMPLE_COM);

        assertNotNull(result);
        assertEquals(1, result.size());
        JsonObject pageData = result.get(0).getAsJsonObject();
        assertEquals(EXAMPLE_COM1, pageData.get(PAGE_URL).getAsString());
    }

    @Test
    void testGetSitemapDetails_pageWithoutPriority() {
        String[] pages = {EXAMPLE_COM1};
        when(resourceHelper.getResourceResolver()).thenReturn(resolver);
        when(resolver.adaptTo(Session.class)).thenReturn(session);
        when(resolver.adaptTo(PageManager.class)).thenReturn(pageManager);
        when(pageManager.getPage(CONTENT_PAGE1)).thenReturn(sitemapPage);

        JsonArray result = staticSitemapService.getSitemapDetails(pages, EXAMPLE_COM);

        assertNotNull(result);
        JsonObject pageData = result.get(0).getAsJsonObject();
        assertEquals("0.7", pageData.get("priority").getAsString());
    }
}