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
    @Test
    void testGetHttpRequest() throws Exception {
        // Create instance of HTTPAPIServiceImpl
        HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

        // Test data
        String url = "http://example.com";
        String requestBody = "";
        Map<String, String> requestHeaders = new HashMap<>();
        requestHeaders.put("Content-Type", "application/json");

        // Test with GET method
        HttpRequestBase httpGet = httpAPIService.getHttpRequest("GET", requestBody, url, requestHeaders);
        assertTrue(httpGet instanceof HttpGet);
        assertEquals(url, httpGet.getURI().toString());
        assertEquals("application/json", httpGet.getFirstHeader("Content-Type").getValue());

        // Test with POST method
        HttpRequestBase httpPost = httpAPIService.getHttpRequest("POST", requestBody, url, requestHeaders);
        assertTrue(httpPost instanceof HttpPost);
        assertEquals(url, httpPost.getURI().toString());
        assertEquals("application/json", httpPost.getFirstHeader("Content-Type").getValue());

        // Test with invalid HTTP method
        assertThrows(ServiceException.class, () -> httpAPIService.getHttpRequest("INVALID_METHOD", requestBody, url, requestHeaders));
    }

    @Test
    void testGetHttpPost() throws UnsupportedEncodingException {
        // Create instance of HTTPAPIServiceImpl
        HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

        // Test data
        String url = "http://example.com";
        String requestBody = "Test body";
        Map<String, String> requestHeaders = new HashMap<>();
        requestHeaders.put("Content-Type", "application/json");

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
        assertEquals("application/json", httpPost.getFirstHeader("Content-Type").getValue());
    }

    @Test
     void testExecuteHTTPCall() throws ServiceException {
        // Create instance of HTTPAPIServiceImpl
        HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

        // Prepare input parameters
        String httpMethod = "GET";
        String requestBody = null;
        String url = "http://example.com";
        Map<String, String> requestHeaders = new HashMap<>();

        // Invoke the method under test
        JsonObject result = httpAPIService.executeHTTPCall(httpMethod, requestBody, url, requestHeaders);

        // Verify the result
        Assert.assertNotNull(result);
        Assert.assertEquals(200,result.get("statusCode").getAsInt());

    }

    // @Test
    // public void testExecuteHTTPCall_Failure() {
    //     // Mock input parameters for failure scenario
    //     String httpMethod = "GET";
    //     String requestBody = null;
    //     String url = "http://nonexistent-url.com";
    //     Map<String, String> requestHeaders = new HashMap<>();

    //     // Create instance of HTTPAPIServiceImpl
    //     HTTPAPIServiceImpl httpAPIService = new HTTPAPIServiceImpl();

    //     try {
    //         // Execute the HTTP call
    //         JsonObject response = httpAPIService.executeHTTPCall(httpMethod, requestBody, url, requestHeaders);

    //         // Assertions for failure case
    //         Assertions.fail("Expected ServiceException was not thrown.");
    //     } catch (ServiceException e) {
    //         // Expected exception thrown, assert accordingly
    //         Assertions.assertEquals("No such host is known (nonexistent-url.com)", e.getMessage());
    //     }
    // }

}

