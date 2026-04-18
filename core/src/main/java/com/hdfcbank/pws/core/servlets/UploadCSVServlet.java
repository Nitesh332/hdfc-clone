package com.hdfcbank.pws.core.servlets;

import com.hdfcbank.pws.core.services.UploadCSVService;
import com.opencsv.CSVReader;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.io.InputStream;
import java.util.Map;

import static com.hdfcbank.pws.core.servlets.UploadCSVServlet.UPLOAD_CSV_RESOURCE_TYPE;

@Component(service = Servlet.class, property = {
        "sling.servlet.methods=GET",
        "sling.servlet.methods=POST",
        "sling.servlet.resourceTypes="+UPLOAD_CSV_RESOURCE_TYPE,
        "sling.servlet.extensions=json"
})
public class UploadCSVServlet extends SlingAllMethodsServlet {

    final static String UPLOAD_CSV_RESOURCE_TYPE="apps/hdfc/uploadcsv";

    @Reference
    transient UploadCSVService uploadCSVService;
    @Override
    protected void doPost( SlingHttpServletRequest request,SlingHttpServletResponse response) throws ServletException, IOException {

        InputStream csvInputStream = request.getRequestParameter("csv").getInputStream();
        String rootPath= request.getParameter("rootPath");
        String csvName= request.getParameter("csvName");
        csvName=toCamelCase(csvName);
        CSVReader reader = new CSVReader(new InputStreamReader(csvInputStream, StandardCharsets.UTF_8));
        Map<String,String> map=uploadCSVService.uploadCsvRecord(csvName,rootPath);
        if(map.containsKey(csvName)) {
            rootPath = map.get(csvName);
        }
        response.getWriter().println(uploadCSVService.uploadDataInNode(reader,csvName,rootPath));
    }

    @Override
    protected void doGet(SlingHttpServletRequest request,SlingHttpServletResponse response) throws IOException {
        response.setContentType("application/json");
        response.getWriter().println(uploadCSVService.getNodeProperties());
    }

    private static String toCamelCase(String input) {
        StringBuilder result = new StringBuilder();
        for (char c : input.toCharArray()) {
            if (c == ' ') {
              result.append("_");
            } else {
                result.append(Character.toLowerCase(c));
            }
        }

        return result.toString();
    }
}
