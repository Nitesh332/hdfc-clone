package com.hdfcbank.pws.core.servlets;

import com.day.cq.wcm.api.NameConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;


@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=apps/hdfc/checkemptypage", "sling.servlet.extensions=json"})
public class CheckEmptyPageServlet extends SlingAllMethodsServlet {
    @Reference
    transient ResourceHelper resourceHelper;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");
        Session session = null;
        ResourceResolver resourceResolver = null;
        try {
            String requestVariationsStr = request.getParameter("path");
            String value = request.getParameter("excludePage");
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            JsonArray jsonArray = new JsonArray();
            JsonParser jsonParser = new JsonParser();
            JsonArray jsonElements = jsonParser.parse(requestVariationsStr).getAsJsonArray();
            for (int i = 0; i < jsonElements.size(); i++) {
                Node node = resourceResolver.getResource(jsonElements.get(i).getAsString()).adaptTo(Node.class);
                node.remove();
                session.save();
                jsonArray.add(node.getPath());
            }
            out.println(jsonArray);
        } catch (Exception e) {

        }
    }
    public static boolean isBoolean(String str) {
        if (str == null) return false;
        String lowerStr = str.toLowerCase();
        return lowerStr.equals("true") || lowerStr.equals("false");
    }
}
