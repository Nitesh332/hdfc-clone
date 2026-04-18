package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.http.HttpEntity;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.InputStreamEntity;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import javax.servlet.Servlet;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleSmallCase;

@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=apps/hdfc/replace",
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json" })
public class ReplaceValueServlet extends SlingAllMethodsServlet {
    @Reference
    ResourceHelper resourceHelper;
    @Override
    protected void doPost(SlingHttpServletRequest request,SlingHttpServletResponse response) throws IOException {
        response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
        String rootPath = request.getParameter("rootPath");
        String key = request.getParameter("key");
        String filePath="D:/Nitesh/";
        String filePaths=request.getParameter("filePaths");
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            Workspace workspace = session.getWorkspace();
            QueryManager queryManager = workspace.getQueryManager();
            String queryString = "SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE(["+rootPath+"])";
            Query query = queryManager.createQuery(queryString, Query.JCR_SQL2);
            QueryResult queryResult = query.execute();
            NodeIterator nodeIterator = queryResult.getNodes();
            JsonArray jsonArray=new JsonArray();
            while (nodeIterator.hasNext()) {
                Node node = nodeIterator.nextNode();
                if (node.hasProperty("text")) {
                    String html = node.getProperty("text").getString();
                    ;
                    Document doc = Jsoup.parse(html);
                    Elements links = doc.select("a");
                    // Iterate through each link and print the href and text
                    for (Element link : links) {
                        JsonObject responseObj = new JsonObject();
                        String hrefUrl = link.attr("href");
                        if (hrefUrl.startsWith(key)) {
                            String[] segments = hrefUrl.split("/");
                            String fileName = convertToTitleSmallCase(segments[segments.length - 1]);
                            fileName = java.net.URLDecoder.decode(fileName, String.valueOf(java.nio.charset.StandardCharsets.UTF_8));
                            String pdfSuffix = "";
                            if (fileName.endsWith(".pdf")) {
                                pdfSuffix = ".pdf";
                                fileName = fileName.substring(0, fileName.length() - 4); // Remove the ".pdf" part for processing
                            }
                            String result = fileName.replaceAll("[^a-zA-Z0-9]+", "-") // Replace non-alphanumeric with hyphen
                                    .replaceAll(" ", "-")        // Replace spaces with hyphen
                                    .replaceAll("-+", "-")       // Replace multiple hyphens with a single hyphen
                                    .replaceAll("^-+", "")       // Remove leading hyphens
                                    .replaceAll("-+$", "");      // Remove trailing hyphens

                            result += pdfSuffix;
                            downloadPDF(hrefUrl, filePath, result);
                            responseObj.addProperty("existingURL", hrefUrl);
                            String damPdfPath = assetApiHit(request, filePath, result, "8", session, filePaths, responseObj);
                            if (!damPdfPath.isEmpty()) {
                                html=html.replace(hrefUrl, damPdfPath);

                            }
                            jsonArray.add(responseObj);
                        }
                    }
                    if(!html.isEmpty()) {
                        node.setProperty("text", html);
                        session.save();
                    }
                }
            }
            response.getWriter().println(jsonArray);
        }catch (Exception e){
            response.getWriter().println(e);
        }
    }
    public static void downloadPDF(String urlString, String filePath, String attach_file) {
        HttpURLConnection httpConn = null;
        InputStream inputStream = null;
        FileOutputStream outputStream = null;

        try {

            URL url = new URL(urlString);
            httpConn = (HttpURLConnection) url.openConnection();
            httpConn.setRequestMethod("GET");
            httpConn.connect();

            // Check if the response code is HTTP_OK (200)
            if (httpConn.getResponseCode() != HttpURLConnection.HTTP_OK) {
                System.out.println("No file to download. Server replied HTTP code: " + httpConn.getResponseCode());
                return;
            }
            // Open input stream to the file
            inputStream = new BufferedInputStream(httpConn.getInputStream());
            outputStream = new FileOutputStream(filePath + attach_file);

            byte[] buffer = new byte[4096];
            int bytesRead;

            // Read the input stream and write to the output file
            while ((bytesRead = inputStream.read(buffer)) != -1) {
                outputStream.write(buffer, 0, bytesRead);
            }

            System.out.println("PDF downloaded to: " + filePath);

        } catch (IOException e) {
            e.printStackTrace();
        } finally {
            // Close all streams and connections
            try {
                if (outputStream != null) {
                    outputStream.close();
                }
                if (inputStream != null) {
                    inputStream.close();
                }
                if (httpConn != null) {
                    httpConn.disconnect();
                }
            } catch (IOException ex) {
                ex.printStackTrace();
            }
        }
    }
    public String assetApiHit(SlingHttpServletRequest request, String pdfFilePath, String attach_file, String attachment_id, Session session, String filePath, JsonObject jsonObject) throws RepositoryException {
        createFolderPath(session, filePath);

        String apiUrl = "http://" + request.getServerName() + ":" + request.getServerPort() + "/api/assets" + filePath.replace("/content/dam", "") + "/" + attach_file;

        HttpClient httpClient = HttpClients.createDefault();
        HttpPost httpPost = new HttpPost(apiUrl);
        httpPost.setHeader("Authorization", "Basic YWRtaW46YWRtaW4=");
        ContentType contentType = ContentType.create("application/pdf");
        httpPost.setHeader("Content-Type", "application/pdf");
        httpPost.setHeader("Cookie", "cq-authoring-mode=TOUCH");
        File pdfFile = new File(pdfFilePath + attach_file);
        HttpResponse apiResponse = null;
        if (pdfFile.isFile()) {
            try {
                FileInputStream fileInputStream = new FileInputStream(pdfFile);
                HttpEntity entity = new InputStreamEntity(fileInputStream, contentType);
                httpPost.setEntity(entity);

                apiResponse = httpClient.execute(httpPost);
                int statusCode = apiResponse.getStatusLine().getStatusCode();
                if (statusCode == 201) {

                }
                String response = EntityUtils.toString(apiResponse.getEntity());
                JsonParser jsonParser = new JsonParser();
                JsonObject responseObject = jsonParser.parse(response).getAsJsonObject();
                jsonObject.addProperty("statusCode", statusCode);
                if (statusCode == 409) {
                    String damPath = responseObject.get("properties").getAsJsonObject().get("status.message").getAsString().replace("/api/assets/", "content/dam/");
                    jsonObject.addProperty("alreadyExist",damPath);
                } else if (statusCode == 201) {
                    jsonObject.addProperty("Created",filePath + "/" + attach_file);
                } else {
                    jsonObject.addProperty("NotCreated",responseObject.get("properties").getAsJsonObject().get("status.message").getAsString());
                }


            } catch (Exception e) {

            }
        }else {
            jsonObject.addProperty("newUrl", "invalid PDF URL");
            return "";

        }
        return filePath + "/" + attach_file;
    }
    private void createFolderPath(Session session, String path) throws RepositoryException {
        String[] nodes = path.split("/");
        Node currentNode = session.getRootNode();

        for (String nodeName : nodes) {
            if (nodeName.isEmpty()) {
                continue; // Skip empty parts (e.g., for leading slashes)
            }
            if (!currentNode.hasNode(nodeName)) {
                currentNode = currentNode.addNode(nodeName, "sling:Folder");
                session.save();
            } else {
                currentNode = currentNode.getNode(nodeName);
            }
        }
    }
}