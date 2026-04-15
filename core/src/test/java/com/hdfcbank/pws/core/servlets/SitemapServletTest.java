package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.StaticSitemapService;
import io.wcm.testing.mock.aem.junit5.AemContext;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.lang.reflect.Field;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(io.wcm.testing.mock.aem.junit5.AemContextExtension.class)
class SitemapServletTest {

    private final AemContext context = new AemContext();

    private SitemapServlet servlet;

    @Mock
    private StaticSitemapService staticSitemapService;

    @BeforeEach
    void setup() throws Exception {
        MockitoAnnotations.openMocks(this);

        servlet = new SitemapServlet();

        Field field = SitemapServlet.class.getDeclaredField("staticSitemapService");
        field.setAccessible(true);
        field.set(servlet, staticSitemapService);
    }

    private void createSitemapStructure(boolean v1Enabled) {

        context.create().page("/content/test-page");

        context.create().resource("/content/test-page/jcr:content/root");
        context.create().resource("/content/test-page/jcr:content/root/container");
        context.create().resource("/content/test-page/jcr:content/root/container/container");

        context.create().resource("/content/test-page/jcr:content/root/container/container/sitemapcomp",
                "enablevone", v1Enabled ? "true" : "false",
                "issitemapvone", "true",
                "issitemap", "false"
        );

        context.currentResource("/content/test-page/jcr:content");
    }

    @Test
    void testV1SitemapWithoutService() throws Exception {

        createSitemapStructure(true);

        context.create().resource("/content/test-page/jcr:content/root/container/container/sitemapcomp/sitemaplist");
        context.create().resource("/content/test-page/jcr:content/root/container/container/sitemapcomp/sitemaplist/item",
                "sitemapurlsvone", "https://test.com/page1",
                "frequency", "daily",
                "priority", "0.8",
                "prorityconfig", "false"
        );

        servlet.doGet(context.request(), context.response());

        String output = context.response().getOutputAsString();

        assertTrue(output.contains("<sitemap>"));
        assertTrue(output.contains("https://test.com/page1"));
    }

    @Test
    void testV1SitemapWithServicePriority() throws Exception {

        createSitemapStructure(true);

        context.create().resource("/content/test-page/jcr:content/root/container/container/sitemapcomp/sitemaplist");
        context.create().resource("/content/test-page/jcr:content/root/container/container/sitemapcomp/sitemaplist/item",
                "sitemapurlsvone", "https://test.com/page2",
                "frequency", "daily",
                "prorityconfig", "true"
        );

        JsonArray jsonArray = new JsonArray();
        JsonObject obj = new JsonObject();
        obj.addProperty("pageUrl", "https://test.com/page2");
        obj.addProperty("lastMod", "2024-01-01");
        obj.addProperty(Literals.Sitemap.PRIORITY, "0.9");
        jsonArray.add(obj);

        when(staticSitemapService.getSitemapDetails(any(), any())).thenReturn(jsonArray);

        servlet.doGet(context.request(), context.response());

        String output = context.response().getOutputAsString();

        assertTrue(output.contains("2024-01-01"));
        assertTrue(output.contains("0.9"));
    }

    @Test
    void testV2Sitemap() throws Exception {

        createSitemapStructure(false);

        context.resourceResolver()
                .getResource("/content/test-page/jcr:content/root/container/container/sitemapcomp")
                .adaptTo(org.apache.sling.api.resource.ModifiableValueMap.class)
                .put("sitemapurls", "https://test.com/v2");

        servlet.doGet(context.request(), context.response());

        String output = context.response().getOutputAsString();

        assertTrue(output.contains("<url>"));
        assertTrue(output.contains("https://test.com/v2"));
    }

    @Test
    void testRootPriority() throws Exception {

        createSitemapStructure(false);

        context.resourceResolver()
                .getResource("/content/test-page/jcr:content/root/container/container/sitemapcomp")
                .adaptTo(org.apache.sling.api.resource.ModifiableValueMap.class)
                .put("sitemapurls", "http://localhost");

        servlet.doGet(context.request(), context.response());

        String output = context.response().getOutputAsString();

        assertTrue(output.contains("<priority>1</priority>"));
    }


    @Test
    void testExceptionHandling() throws Exception {

        context.create().page("/content/error-page");
        context.currentResource("/content/error-page/jcr:content");

        servlet.doGet(context.request(), context.response());

        String output = context.response().getOutputAsString();

        assertTrue(output.contains("<urlset"));
    }
}