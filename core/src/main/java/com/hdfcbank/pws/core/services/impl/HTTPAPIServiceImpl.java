package com.hdfcbank.pws.core.services.impl;

import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.HttpService;
import org.apache.http.Header;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.client.methods.HttpRequestBase;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.apache.sling.api.servlets.HttpConstants;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.rmi.ServerException;
import java.util.Map;

@Component(service = HttpService.class, immediate = true)
public class HTTPAPIServiceImpl implements HttpService {

    public static final String STATUS_CODE = "statusCode";
    public static final String RESPONSE = "response";
    private final Logger log = LoggerFactory.getLogger(this.getClass());



    @Override
    public JsonObject executeHTTPCall(String httpMethod, String requestBody, String url,
                                      Map<String, String> requestHeaders) throws ServiceException {
        try {
            HttpRequestBase httpRequestBase = getHttpRequest(httpMethod, requestBody, url, requestHeaders);
            JsonObject jsonObject = new JsonObject();
            try (CloseableHttpClient httpClient = HttpClients.createDefault();
                 CloseableHttpResponse response = httpClient.execute(httpRequestBase)) {
                int statusCode = response.getStatusLine().getStatusCode();
                String result = EntityUtils.toString(response.getEntity());


                /** Read HTTP Response Headers and add in JsonObject **/
                JsonObject responseHeaderJson = new JsonObject();
                Header[] responseHeaders = response.getAllHeaders();
                for (Header header : responseHeaders) {
                    responseHeaderJson.addProperty(header.getName(), header.getValue());
                }
                /** Generate Response with status code and response string **/
                jsonObject.addProperty(STATUS_CODE, statusCode);
                jsonObject.addProperty(RESPONSE, result);
            }
            return jsonObject;
        } catch (RuntimeException | IOException e) {
            log.error("Exception--> {}",e.getMessage());
            throw new ServiceException(e.getMessage(), 0);
        }

    }
    public HttpRequestBase getHttpPost(String url, String requestBody, Map<String, String> requestHeader)
            throws UnsupportedEncodingException {
        HttpPost httpPost = new HttpPost(url);
        requestHeader.entrySet().forEach(entry -> httpPost.setHeader(entry.getKey(), entry.getValue()));
        StringEntity stringEntity = new StringEntity(requestBody);
        httpPost.setEntity(stringEntity);
        return httpPost;
    }

    @Override
    public HttpRequestBase getHttpRequest(String httpMethod, String requestBody, String url,
                                          Map<String, String> requestHeader) throws ServerException, UnsupportedEncodingException, ServiceException {
        HttpRequestBase httpRequestBase;
        if (httpMethod.equalsIgnoreCase(HttpConstants.METHOD_POST)) {
            httpRequestBase = getHttpPost(url, requestBody, requestHeader);
        } else if (httpMethod.equalsIgnoreCase(HttpConstants.METHOD_GET)) {
            httpRequestBase = getHttpGet(url, requestHeader);
        } else {
            throw new ServiceException("Invalid Http Method");
        }
        return httpRequestBase;
    }
    public HttpRequestBase getHttpGet(String url, Map<String, String> requestHeader) {
        HttpGet httpGet = new HttpGet(url);
        requestHeader.entrySet().forEach(entry -> httpGet.setHeader(entry.getKey(), entry.getValue()));
        return httpGet;
    }

}
