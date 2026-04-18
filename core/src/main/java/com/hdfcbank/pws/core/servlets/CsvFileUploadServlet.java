package com.hdfcbank.pws.core.servlets;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.search.PredicateConverter;
import com.day.cq.search.PredicateGroup;
import com.day.cq.search.Query;
import com.day.cq.search.QueryBuilder;
import com.day.cq.search.result.Hit;
import com.day.cq.search.result.SearchResult;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import org.apache.http.util.EntityUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.apache.http.HttpEntity;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.InputStreamEntity;
import org.apache.http.impl.client.HttpClients;

import javax.jcr.Node;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.servlet.Servlet;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleSmallCase;

@Component(service = Servlet.class, property = {
        Constants.SERVICE_DESCRIPTION + "=Excel to Node Converter Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=apps/hdfc/fileupload"})
public class CsvFileUploadServlet extends SlingAllMethodsServlet {
    Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    private QueryBuilder builder;
    @Reference
    ResourceResolverFactory resourceResolverFactory;

    @Reference
    ResourceHelper resourceHelper;


    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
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
                    String filePath = "D:/Nitesh/";
                    String filePaths = values[2];

                    String newPageUrl = values[1];

                    String fullText = "";
                    if (!newPageUrl.isEmpty()) {
                        jsonArray.add(send(fullText, newPageUrl, filePath, request, filePaths, newPageUrl));
                    }
                }
                j++;
            }
            out.println(jsonArray);

        } catch (CsvException e) {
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

                    logger.info("API COUNT ::: ");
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
                logger.info("API URL :: " + apiUrl);
                logger.info("API RESPONSE ::: " + statusCode);
                logger.info("END ASSETS :: " + attachment_id);

            } catch (Exception e) {
                logger.info("API EXCEPTION :: " + e);
            }
        }else {
            jsonObject.addProperty("newUrl", "invalid PDF URL");
            return "";

        }
        return filePath + "/" + attach_file;
    }

    public JsonObject send(String fulltext, String aemPath, String filePath, SlingHttpServletRequest request, String filePaths, String newPageUrl)
            throws ServiceException, IOException {
        logger.debug("GlobalSiteSearchHandler send Method start");
        JsonObject finalObject = new JsonObject();
        Map<String, Object> map = new HashMap<>();
        map.put(ResourceResolverFactory.SUBSERVICE, "subServiceName");
        JsonObject responseObject = new JsonObject();

        Session session = null;
        ResourceResolver resourceResolver = null;
        try {
            resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
            session = resourceResolver.adaptTo(Session.class);

            Map<String, String> predicatesMap = new HashMap<>();

            predicatesMap.put("fulltext", fulltext);
            predicatesMap.put("path", aemPath);
            predicatesMap.put("p.limit", "-1");

            PredicateGroup predicates = PredicateConverter.createPredicates(predicatesMap);

            Query query = builder.createQuery(predicates, session);

            SearchResult queryResult = query.getResult();
            logger.debug("GET HITS: {}", queryResult.getHits());
            logger.debug("GET TOTAL MATCHES: {} ", queryResult.getTotalMatches());
            logger.debug("QUERY: {}", queryResult.getQueryStatement());
            JsonArray jsonArray = new JsonArray();

            Map<String, String> checkDuplicate = new HashMap<>();
            JsonArray responseArray = new JsonArray();
            for (Hit hit : queryResult.getHits()) {

                try {
                    logger.debug("Hit - Get Path : {}", hit.getPath());

                    if ((hit.getPath().contains("/content/hdfcbankpws") && hit.getPath().contains("/jcr:content")) || hit.getPath().startsWith("/content")) {
                        String path = hit.getPath();


                            Node baseNodePath = resourceResolver
                                    .getResource(hit.getPath()).adaptTo(Node.class);
                            Iterator<Property> properties = baseNodePath.getProperties();

                            while (properties.hasNext()) {
                                Property property = properties.next();
                                String key = property.getName();
                                String html = property.getValue().getString();
                                Document doc = Jsoup.parse(html);
                                Elements links = doc.select("a");
                                // Iterate through each link and print the href and text
                                for (Element link : links) {
                                    JsonObject response = new JsonObject();
                                    String hrefUrl = link.attr("href");
                                    if (hrefUrl.startsWith("https://www.hdfcbank.com/content/bbp/repositories") && hrefUrl.endsWith(".pdf")) {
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
                                        response.addProperty("existingURL", hrefUrl);
                                        String damPdfPath = assetApiHit(request, filePath, result, "8", session, filePaths, response);
                                        if(!damPdfPath.isEmpty()) {
                                            html=html.replace(hrefUrl, damPdfPath);
                                        }
                                        responseArray.add(response);
                                    }

                                baseNodePath.setProperty(key,html);
                                session.save();
                            }

                        }
                    }

                } catch (RuntimeException | RepositoryException e) {

                }
            }
            responseObject.add(newPageUrl, responseArray);
            finalObject.add("responseJson", jsonArray);
            Iterator<Resource> resources = queryResult.getResources();
            if (resources.hasNext()) {
                resources.next().getResourceResolver().close();
            }
            finalObject.add("responseJson", jsonArray);

            return responseObject;
        } catch (RuntimeException | LoginException e) {

        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }

        logger.debug("GlobalSiteSearchHandler send Method End");

        return responseObject;
    }

    private String decodeResponseData(String text) {
        logger.debug("GlobalSiteSearchHandler decodeResponseData Method Start");
        if (text == null) {
            return "";
        }
        text = text.replace("&lt;", "<").replace("&gt;", ">").replace("&apos;", "'").replace("&quot;", "\"")
                .replace("&amp;amp;", "&").replace("&amp;", "&").replace("&acirc;&euro;&trade;", "'");

        logger.debug("GlobalSiteSearchHandler decodeResponseDate method End");
        return text;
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
