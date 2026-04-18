package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.Node;

import javax.jcr.Session;
import javax.servlet.Servlet;

import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Objects;

@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=apps/hdfc/title",
        "sling.servlet.extensions=json"
})
public class CreateAddJCRTitleServlet extends SlingAllMethodsServlet {

    @Reference
    transient ResourceHelper resourceHelper;

    @Override
    protected void doPost(SlingHttpServletRequest request,SlingHttpServletResponse response) throws IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");
        InputStream inputStream = request.getRequestParameter("csv").getInputStream();
        CSVReader csvReader = new CSVReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));

        try {
            ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
            Session session = resourceResolver.adaptTo(Session.class);
            List<String[]> rows = csvReader.readAll();
            int j = 0;
            JsonArray jsonArray=new JsonArray();
            for (String[] values : rows) {
                JsonObject jsonObject=new JsonObject();
                if (j >= 1) {
                    if (Objects.nonNull(values[0])&&session.itemExists(values[0])) {
                        Resource resource = resourceResolver.getResource(values[0]);
                        Node node = resource.adaptTo(Node.class);
                        if (node.hasNode("jcr:content")) {
                            Node jrcNode = node.getNode("jcr:content");
                            if (Objects.nonNull(values[1])) {
                                if (jrcNode.hasProperty("pageTitle")&&jrcNode.getProperty("pageTitle").getString().equalsIgnoreCase(values[1])) {
                                    jsonObject.addProperty("pageTitle",values[1]+"Value Exists");
                                } else {
                                    jrcNode.setProperty("pageTitle", values[1]);
                                    session.save();
                                    jsonObject.addProperty("pageTitle", values[1]);
                                }
                                if (jrcNode.hasProperty("jcr:title")&&jrcNode.getProperty("jcr:title").getString().equalsIgnoreCase(values[1])) {
                                    jsonObject.addProperty("jcr:title", values[1]+"Value Exists");
                                } else {
                                    jrcNode.setProperty("jcr:title", values[1]);
                                    session.save();
                                    jsonObject.addProperty("jcr:title", values[1]);
                                }
                            }
                            if (Objects.nonNull(values[2])) {
                                if (jrcNode.hasProperty("jcr:description")&&jrcNode.getProperty("jcr:description").getString().equalsIgnoreCase(values[2])) {
                                    jsonObject.addProperty("jcr:description", values[2]+"Value Exists");
                                } else {
                                    jrcNode.setProperty("jcr:description", values[2]);
                                    session.save();
                                    jsonObject.addProperty("jcr:description", values[2]);
                                }
                            }
                        }
                    }else {
                        jsonObject.addProperty("url does not exist",values[0]);
                    }
                }
                j++;
                jsonArray.add(jsonObject);
            }
            response.getWriter().println("Response"+jsonArray);
        }catch (Exception e){
            response.getWriter().println("Exception"+e);
        }
    }
}
