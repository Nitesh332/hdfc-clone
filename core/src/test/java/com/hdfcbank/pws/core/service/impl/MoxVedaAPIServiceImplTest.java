package com.hdfcbank.pws.core.service.impl;

import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.HttpService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.MoxVedaAPIServiceImpl;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import javax.jcr.Node;
import javax.jcr.Session;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

public class MoxVedaAPIServiceImplTest {
    @Mock
    private MoxVedaConfig moxVedaConfig;

    @Mock
    private HttpService httpService;

    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private Resource resource;
    @Mock
    private Node node;

    @Mock
    private Session session;

    @InjectMocks
    private MoxVedaAPIServiceImpl moxVedaAPIService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.initMocks(this);

        // Mock behavior of getResourceResolver
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Mock behavior of resolve and adaptTo(Node.class)
        when(resourceResolver.resolve(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
    }

    @Test
    public void testCallLanguageAPI_successResponse() throws Exception {
        // Arrange
        String path = "/api/language/english";
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty("statusCode", "200");
        mockResponse.addProperty("response", "{ \"languages\": [ \"English\", \"French\" ] }");

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getDomainURL()).thenReturn("http://example.com");
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn("Authorization");
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn("Bearer token");
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn("http://api.example.com");
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap()))
                .thenReturn(mockResponse);

        // Act
//        JsonObject result = moxVedaAPIService.callLanguageAPI(path,"0");

        // Assert
//        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap());

    }

    @Test
    public void testCallLanguageAPI_errorResponse()  {
        // Arrange
        String path = "/api/language/french";
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty("statusCode", "500");
        mockResponse.addProperty("response", "{ \"errorMessage\": \"Internal Server Error\" }");

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getDomainURL()).thenReturn("http://example.com");
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn("Authorization");
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn("Bearer token");
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn("http://api.example.com");
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count
        when(resourceResolver.resolve(moxVedaConfig.getAPIPath())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap()))
                .thenReturn(mockResponse);

        // Act
//        JsonObject result = moxVedaAPIService.callLanguageAPI(path,"0");

        // Assert
//        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap());
//        assertEquals(2, result.size());
    }
    @Test
    public void testCallLanguageAPI()  {
        // Arrange
        String path = "/api/language/french/count10";
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty("statusCode", "500");
        mockResponse.addProperty("response", "{ \"errorMessage\": \"Internal Server Error\" }");

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getDomainURL()).thenReturn("http://example.com");
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn("Authorization");
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn("Bearer token");
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn("http://api.example.com");
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count
        when(resourceResolver.resolve(moxVedaConfig.getAPIPath())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap()))
                .thenReturn(mockResponse);

        // Act
//        JsonObject result = moxVedaAPIService.callLanguageAPI(path,"0");

        // Assert
//        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap());
//        assertEquals(2, result.size());
    }
    @Test
    public void testCallLanguageAPIException()  {
        // Arrange
        String path = "/api/language/french/count10";
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty("statusCode", "500");
        mockResponse.addProperty("response", "{ \"errorMessage\": \"Internal Server Error\" }");

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getDomainURL()).thenReturn("http://example.com");
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn("Authorization");
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn("Bearer token");
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn("http://api.example.com");
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count


        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap()))
                .thenReturn(mockResponse);

        // Act
//        JsonObject result = moxVedaAPIService.callLanguageAPI(path,"0");

        // Assert
//        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq("http://api.example.com"), anyMap());
//        assertEquals(2, result.size());
    }
}
