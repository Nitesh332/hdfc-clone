package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonArray;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.Node;
import javax.jcr.Session;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Component(service = Servlet.class, property = {
        Constants.SERVICE_DESCRIPTION + "=Excel to Node Converter Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=apps/hdfc/set/value"})
public class UpdateNodeInProject extends SlingAllMethodsServlet {
    @Reference
    transient ResourceHelper resourceHelper;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws  IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");
        InputStream inputStream = request.getRequestParameter("csv").getInputStream();
        CSVReader csvReader = new CSVReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));
        JsonArray jsonArray = new JsonArray();
        int j = 0;
        try {
            List<String[]> rows = csvReader.readAll();
            for (String[] values : rows) {
                if (j >= 1) {
                    String filePath = values[0];
                    String propertyKey = values[1];
                    String propertyValue = values[2];
                    String responseValue = downloadPDF(filePath, propertyKey, propertyValue);
                    if (!responseValue.isEmpty()) {
                        jsonArray.add(responseValue);
                    }
                }
                j++;
            }
            out.println(jsonArray);

        } catch (CsvException e) {
            out.println("Exception " + e);
        }
    }

    public String downloadPDF(String filePath, String propertyKey, String propertyValue) {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        try {
            Resource resource = resourceResolver.getResource(filePath);
            Node node = resource.adaptTo(Node.class);
            if (propertyValue.contains(",")) {
                String[] value = propertyValue.split(",");
                node.setProperty(propertyKey, value);
                session.save();
                return filePath;
            } else {
                if (node.hasProperty(propertyKey)) {
                    String value = node.getProperty(propertyKey).getString();
                    if (!value.equalsIgnoreCase(propertyValue)) {
                        node.setProperty(propertyKey, propertyValue);
                        session.save();
                        return filePath;
                    }
                    return "";
                } else {
                    node.setProperty(propertyKey, propertyValue);
                    session.save();
                    return filePath;
                }
            }
        } catch (Exception e) {
            return e.toString();
        }
    }
}
