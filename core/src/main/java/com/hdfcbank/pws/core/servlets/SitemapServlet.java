package com.hdfcbank.pws.core.servlets;

import com.hdfcbank.pws.core.services.SitemapHandlerService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import java.io.IOException;
import java.io.PrintWriter;


@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=" + "hdfcbankpws/components/page",
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=xml"
})
public class SitemapServlet extends SlingAllMethodsServlet {
    Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    SitemapHandlerService sitemapHandler;
    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        SlingHttpServletRequest slingRequest = (SlingHttpServletRequest) request;
        String extensionString = (slingRequest.getRequestPathInfo().getExtension() != null)
                ? slingRequest.getRequestPathInfo().getExtension()
                : "";
        String reqURL = slingRequest.getRequestURI();

        String domainName = slingRequest.getRequestURL().toString().replace(slingRequest.getRequestURI(), "");

        if (reqURL.startsWith("/content/hdfcbankpws")) {
            String pathInfo = slingRequest.getPathInfo();
            String pdpNodePath = pathInfo.substring(0, pathInfo.lastIndexOf("-"));

            logger.debug("trimPathInfo {}", pdpNodePath);

            StringBuilder xmlStringBuilder = sitemapHandler.getXMLData(slingRequest, pdpNodePath, domainName);

            PrintWriter out = response.getWriter();
            response.setContentType("application/xml");
            out.println(xmlStringBuilder.toString());
        }
    }
}
