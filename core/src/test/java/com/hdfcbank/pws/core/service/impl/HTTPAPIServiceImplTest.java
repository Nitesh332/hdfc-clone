package com.hdfcbank.pws.core.service.impl;


import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.impl.HTTPAPIServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junit.framework.Assert;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.client.methods.HttpRequestBase;
import org.apache.http.entity.StringEntity;
import org.apache.http.util.EntityUtils;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import org.osgi.framework.ServiceException;

import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class HTTPAPIServiceImplTest {
    public static String CONTENT_TYPE="Content-Type";
    public static String APPLICATION_JSON="application/json";
    public static String EXAMPLE_COM="http://example.com";
    @Test
    void testGetHttpRequest() throws Exception {
        // Create instance of HTTPAPIServiceImpl
        HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

        // Test data
        String url = EXAMPLE_COM;
        String requestBody = "";
        Map<String, String> requestHeaders = new HashMap<>();
        requestHeaders.put(CONTENT_TYPE, APPLICATION_JSON);

        // Test with GET method
        HttpRequestBase httpGet = httpAPIService.getHttpRequest("GET", requestBody, url, requestHeaders);
        assertTrue(httpGet instanceof HttpGet);
        assertEquals(url, httpGet.getURI().toString());
        assertEquals(APPLICATION_JSON, httpGet.getFirstHeader(CONTENT_TYPE).getValue());

        // Test with POST method
        HttpRequestBase httpPost = httpAPIService.getHttpRequest("POST", requestBody, url, requestHeaders);
        assertTrue(httpPost instanceof HttpPost);
        assertEquals(url, httpPost.getURI().toString());
        assertEquals(APPLICATION_JSON, httpPost.getFirstHeader(CONTENT_TYPE).getValue());

        // Test with invalid HTTP method
        assertThrows(ServiceException.class, () -> httpAPIService.getHttpRequest("INVALID_METHOD", requestBody, url, requestHeaders));
    }

    @Test
    void testGetHttpPost() throws UnsupportedEncodingException {
        // Create instance of HTTPAPIServiceImpl
        HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

        // Test data
        String url = EXAMPLE_COM;
        String requestBody = "Test body";
        Map<String, String> requestHeaders = new HashMap<>();
        requestHeaders.put(CONTENT_TYPE, APPLICATION_JSON);

        // Invoke the method
        HttpPost httpPost = null;
        try {
            httpPost = (HttpPost) httpAPIService.getHttpPost(url, requestBody, requestHeaders);
        } catch (UnsupportedEncodingException e) {
            fail("Unexpected UnsupportedEncodingException");
        }

        // Assertions
        assertNotNull(httpPost);
        assertEquals(url, httpPost.getURI().toString());
        assertNotNull(httpPost.getEntity());
        assertTrue(httpPost.getEntity() instanceof StringEntity);
        try {
            assertEquals(requestBody, EntityUtils.toString(httpPost.getEntity()));
        } catch (IOException e) {
            fail("Unexpected IOException");
        }
        assertEquals(APPLICATION_JSON, httpPost.getFirstHeader(CONTENT_TYPE).getValue());
    }

    @Test
     void testExecuteHTTPCall() throws ServiceException {
        // Create instance of HTTPAPIServiceImpl
        HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

        // Prepare input parameters
        String httpMethod = "GET";
        String requestBody = null;
        String url = EXAMPLE_COM;
        Map<String, String> requestHeaders = new HashMap<>();

        // Invoke the method under test
        JsonObject result = httpAPIService.executeHTTPCall(httpMethod, requestBody, url, requestHeaders);

        // Verify the result
        Assert.assertNotNull(result);
        Assert.assertEquals(200,result.get("statusCode").getAsInt());

    }

     @Test
      void testExecuteHTTPCall_Failure() {
         // Mock input parameters for failure scenario
         String httpMethod = "GET";
         String requestBody = null;
         String url = EXAMPLE_COM;
         Map<String, String> requestHeaders = new HashMap<>();

         // Create instance of HTTPAPIServiceImpl
         HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

         try {
             // Execute the HTTP call
             JsonObject response = httpAPIService.executeHTTPCall(httpMethod, requestBody, url, requestHeaders);

             // Assertions for failure case
             assertEquals(2,response.size());
         } catch (ServiceException e) {
             // Expected exception thrown, assert accordingly
             Assertions.assertEquals("No such host is known (nonexistent-url.com)", e.getMessage());
         }
     }

}

