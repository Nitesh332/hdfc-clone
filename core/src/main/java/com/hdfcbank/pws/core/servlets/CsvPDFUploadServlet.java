package com.hdfcbank.pws.core.servlets;
import com.day.cq.search.QueryBuilder;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.hdfcbank.pws.core.services.CreateContentFragmentService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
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
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.servlet.Servlet;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleSmallCase;

@Component(service = Servlet.class, property = {
        Constants.SERVICE_DESCRIPTION + "=Excel to Node Converter Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=apps/hdfc/csvUpload"})
public class CsvPDFUploadServlet extends SlingAllMethodsServlet {
    Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    private QueryBuilder builder;
    @Reference
    ResourceResolverFactory resourceResolverFactory;

    @Reference
    ResourceHelper resourceHelper;
    @Reference
    transient CreateContentFragmentService createContentFragmentService;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        PrintWriter out = response.getWriter();
        response.setContentType("application/json");
        InputStream inputStream = request.getRequestParameter("csv").getInputStream();
        CSVReader csvReader = new CSVReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));
        JsonArray jsonArray = new JsonArray();
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        int j = 0;
        try {
            List<String[]> rows = csvReader.readAll();
            String[] key = rows.get(0);
            for (String[] values : rows) {
                JsonObject jsonObject = new JsonObject();
                if (j >= 1) {

                    String filePath = "D:/Pdf/";
                    String title = values[0];
                    String pdfName = values[1].trim();
                    String pdfDescription=values[2];
                    String productionUrl = values[3];
                    jsonObject.addProperty("pdfUrl", productionUrl);
                    String type = values[4];
                    String aemDamPath = values[5];
                    String date = values[6];
//                    String[] segments = productionUrl.split("/");
                    if (type.equalsIgnoreCase("PDF")) {
                        String fileName = convertToTitleSmallCase(removeSpecialCharacters(pdfName.trim().replace("%20", "").replace("+", "").replace("30%;", "")) + ".pdf");
                        fileName = java.net.URLDecoder.decode(fileName, String.valueOf(java.nio.charset.StandardCharsets.UTF_8));
                        downloadPDF(productionUrl, filePath, fileName);
                        assetApiHit(request, filePath, fileName, session, aemDamPath, jsonObject, resourceResolver, pdfName, response);
                        if (jsonObject.has("Created")) {
                            session.save();
                            Resource resource = resourceResolver.getResource(aemDamPath + "/" + fileName + "/jcr:content/metadata");
                            Node node = resource.adaptTo(Node.class);
                            if (node.hasNode("dc:title")) {
                                if (node.getProperty("dc:title").getString().equalsIgnoreCase(title)) {
                                    jsonObject.addProperty("setPrperty", "true");
                                } else {
                                    node.setProperty("dc:title", title);
                                }
                            } else {
                                node.setProperty("dc:title", title);
                            }

                            if (node.hasNode("dc:description")) {
                                if (node.getProperty("dc:description").getString().equalsIgnoreCase(pdfDescription)) {
                                    jsonObject.addProperty("setPrperty", "true");
                                } else {
                                    node.setProperty("dc:description", pdfDescription);
                                }
                            } else {
                                node.setProperty("dc:description", pdfDescription);
                            }
                            setPropertyValue(node, jsonObject, "disablePdfDownload", false);
                            setPropertyValue(node, jsonObject, "disablePdfPreview", false);
                            setPropertyValue(node, jsonObject, "disableSocialShare", false);
                            setPropertyValue(node, jsonObject, "isPdfDowloadable", true);
                            setPropertyValue(node, jsonObject, "isPreviewAvaliable", true);
                            setPropertyValue(node, jsonObject, "isSocialShareable", true);
                            if (node.hasNode("date")) {
                                if (node.getProperty("date").getString().equalsIgnoreCase(String.valueOf(dateConversion(date)))) {
                                    jsonObject.addProperty("setPrperty", "true");
                                } else {
                                    node.setProperty("date", dateConversion(date));
                                }
                            } else {
                                node.setProperty("date", dateConversion(date));
                            }
                            session.save();
                            resourceResolver.commit();
                        } else {
                            session.save();
                            Resource resource = resourceResolver.getResource(aemDamPath + "/" + fileName + "/jcr:content/metadata");
                            if (Objects.nonNull(resource)) {
                                Node node = resource.adaptTo(Node.class);
                                if (node.hasNode("dc:title")) {
                                    if (node.getProperty("dc:title").getString().equalsIgnoreCase(title)) {
                                        jsonObject.addProperty("setPrperty", "true");
                                    } else {
                                        node.setProperty("dc:title", title);
                                    }
                                } else {
                                    node.setProperty("dc:title", title);
                                }
                                setPropertyValue(node, jsonObject, "disablePdfDownload", false);
                                setPropertyValue(node, jsonObject, "disablePdfPreview", false);
                                setPropertyValue(node, jsonObject, "disableSocialShare", false);
                                setPropertyValue(node, jsonObject, "isPdfDowloadable", true);
                                setPropertyValue(node, jsonObject, "isPreviewAvaliable", true);
                                setPropertyValue(node, jsonObject, "isSocialShareable", true);
                                if (node.hasNode("date")) {
                                    if (node.getProperty("date").getString().equalsIgnoreCase(String.valueOf(dateConversion(date)))) {
                                        jsonObject.addProperty("setPrperty", "true");
                                    } else {
                                        node.setProperty("date", dateConversion(date));
                                    }
                                } else {
                                    node.setProperty("date", dateConversion(date));
                                }
                                session.save();
                                resourceResolver.commit();
                            }
                        }
                        jsonArray.add(jsonObject);
                    } else {
                        createContentFragmentService.storeCSVDataContent(values,key, aemDamPath,"/conf/hdfcbankpws/settings/dam/cfm/models/pdf-model","pdfName",false);
                    }
                }
                 j++;
                out.println("value :-"+j);
            }
            out.println("value :-"+j);
            out.println(jsonArray);

        } catch (CsvException e) {
            throw new RuntimeException(e);
        } catch (RepositoryException e) {
            throw new RuntimeException(e);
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

    public JsonObject assetApiHit(SlingHttpServletRequest request, String pdfFilePath, String attach_file, Session session, String filePath, JsonObject jsonObject, ResourceResolver resourceResolver, String title, SlingHttpServletResponse responseStd) throws RepositoryException, IOException {
        createFolderPath(session, filePath);

        String apiUrl = "http://" + request.getServerName() + ":" + request.getServerPort() + "/api/assets" + filePath.replace("/content/dam", "") + "/" + attach_file;
        responseStd.getWriter().println("url" + apiUrl);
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

                    logger.info("API COUNT ::: ");
                }
                String response = EntityUtils.toString(apiResponse.getEntity());
                JsonParser jsonParser = new JsonParser();
                JsonObject responseObject = jsonParser.parse(response).getAsJsonObject();
                jsonObject.addProperty("statusCode", statusCode);
                if (statusCode == 409) {
                    String damPath = responseObject.get("properties").getAsJsonObject().get("status.message").getAsString().replace("/api/assets/", "content/dam/");
                    jsonObject.addProperty("alreadyExist", damPath);
                } else if (statusCode == 201) {
                    jsonObject.addProperty("Created", filePath + "/" + attach_file);

                } else {
                    jsonObject.addProperty("NotCreated", responseObject.get("properties").getAsJsonObject().get("status.message").getAsString());
                }

                logger.info("API URL :: " + apiUrl);
                logger.info("API RESPONSE ::: " + statusCode);


            } catch (Exception e) {
                logger.info("API EXCEPTION :: " + apiUrl);
            }
        } else {
            jsonObject.addProperty("newUrl", "invalid PDF URL");
            return jsonObject;
        }
        return jsonObject;
    }

    public void assetApiHitPut(JsonArray jsonArray, ResourceResolver resourceResolver, Session session, String aemDamPath, String fileName, String title) throws RepositoryException {
        for (int i = 0; i < jsonArray.size(); i++) {
            JsonObject jsonObject = jsonArray.get(i).getAsJsonObject();
            if (jsonObject.has("Created")) {
                session.save();
                Resource resource = resourceResolver.getResource(aemDamPath + "/" + fileName + "/jcr:content/metadata");
                Node node = resource.adaptTo(Node.class);
                if (node.hasNode("dc:title")) {
                    node.setProperty("dc:title", title);
                } else {
                    node.setProperty("dc:title", title);
                }
                session.save();
            }
        }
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

    public Calendar dateConversion(String date) {
        // Define the input date format
        DateTimeFormatter inputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

        // Parse the input date string to LocalDateTime
        LocalDateTime localDateTime = LocalDateTime.parse(date, inputFormatter);

        // Specify the desired timezone (e.g., India Standard Time, which is UTC+05:30)
        ZoneId zoneId = ZoneId.of("Asia/Kolkata");

        // Convert the LocalDateTime to ZonedDateTime in the specified time zone
        ZonedDateTime zonedDateTime = localDateTime.atZone(zoneId);

        // Convert ZonedDateTime to Date
        Date dateObj = Date.from(zonedDateTime.toInstant());

        // Create a Calendar instance and set the Date object
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(dateObj);

        return calendar;
    }

    void setPropertyValue(Node node, JsonObject jsonObject, String value, boolean property) throws RepositoryException {
        if (node.hasNode(value)) {
            if (node.getProperty(value).getString().equalsIgnoreCase(String.valueOf(property))) {
                jsonObject.addProperty("setPrperty" + value, "true");
            } else {
                node.setProperty(value, property);
            }
        } else {
            node.setProperty(value, property);
        }
    }
    public static String removeSpecialCharacters(String input) {
        // Use regex to remove all non-alphanumeric characters
        return input.replaceAll("[^a-zA-Z0-9]", " ");
    }
}
