package com.hdfcbank.pws.core.service.impl;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCMailConfig;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.HttpService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.MoxVedaAPIServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.Node;
import javax.jcr.Session;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class MoxVedaAPIServiceImplTest {
    public static String API_LANGUAGE_FRENCH_COUNT10="/api/language/french/count10";
    public static String ERROR_MESSAGE="{ \"errorMessage\": \"Internal Server Error\" }";
    public static String LANGUAGES="languages";
    public static String ENGLISH="English";
    public static String HINDI="hindi";
    public static String URL_API="https://pws-hdfcsites-sit.adobecqms.net/personal-banking1.html";
    public static String ENABLE_TRANSLATION="enableTranslation";
    public static String API_EXAMPLE_COM="http://api.example.com";
    public static String BEARER_TOKEN="Bearer token";
    public static String AUTHORIZATION="Authorization";
    public static String EXAMPLE_COM="http://example.com";
    public static String RESPONSE="response";
    public static String STATUS_CODE="statusCode";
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
    @Mock
    HDFCMailConfig hdfcMailConfig;

    @InjectMocks
    private MoxVedaAPIServiceImpl moxVedaAPIService;

    @BeforeEach
    void setup() {
        MockitoAnnotations.initMocks(this);
    }

    @Test
    void testCallLanguageAPI_successResponse() {
        // Arrange
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty(STATUS_CODE, "200");
        mockResponse.addProperty(RESPONSE, "{ \"languages\": [ \"English\", \"French\" ] }");

        // Mock moxVedaConfig methods
//        when(moxVedaConfig.getSiteRootPath()).thenReturn("test");
//        when(moxVedaConfig.getHdfcPWSDomainURL()).thenReturn(EXAMPLE_COM);
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn(AUTHORIZATION);
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn(BEARER_TOKEN);
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn(API_EXAMPLE_COM);
       // when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap()))
                .thenReturn(mockResponse);

        // Define the expected behavior of the ValueMap

        String nodeName="test";
        JsonObject requestObject=new JsonObject();
        JsonArray jsonUrl=new JsonArray();
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        JsonArray jsonlanguages=new JsonArray();
        jsonlanguages.add(HINDI);
        jsonlanguages.add(ENGLISH);
        requestObject.add("url",jsonUrl);
        requestObject.add(LANGUAGES,jsonlanguages);

        // Act
        JsonObject result = moxVedaAPIService.callLanguageAPI( requestObject, nodeName,moxVedaConfig.getAPIURL(),moxVedaConfig.getAuthHeaderKey(),moxVedaConfig.getAuthHeaderValue(),true);
        assertEquals(2,result.size());
        // Assert
        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap());

    }

    @Test
    void testCallLanguageAPI_errorResponse() {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Mock behavior of resolve and adaptTo(Node.class)
        when(resourceResolver.resolve(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
        // Arrange
         JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty(STATUS_CODE, "500");
        mockResponse.addProperty(RESPONSE, ERROR_MESSAGE);

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getSiteRootPath()).thenReturn("test");
        when(moxVedaConfig.getHdfcPWSDomainURL()).thenReturn(EXAMPLE_COM);
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn(AUTHORIZATION);
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn(BEARER_TOKEN);
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn(API_EXAMPLE_COM);
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count

        when(resource.adaptTo(Node.class)).thenReturn(node);

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap()))
                .thenReturn(mockResponse);
        ValueMap valueMap = mock(ValueMap.class);
        when(resource.getValueMap()).thenReturn(valueMap);
        when(valueMap.containsKey(ENABLE_TRANSLATION)).thenReturn(true);
        when(valueMap.get(ENABLE_TRANSLATION)).thenReturn("true");
        when(hdfcMailConfig.getEnabledEvent()).thenReturn(false);
        String nodeName="test";
        JsonObject requestObject=new JsonObject();
        JsonArray jsonUrl=new JsonArray();
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        JsonArray jsonlanguages=new JsonArray();
        jsonlanguages.add(HINDI);
        jsonlanguages.add(ENGLISH);
        requestObject.add("url",jsonUrl);
        requestObject.add(LANGUAGES,jsonlanguages);
        // Act
        JsonObject result = moxVedaAPIService.callLanguageAPI( requestObject, nodeName,moxVedaConfig.getAPIURL(),moxVedaConfig.getAuthHeaderKey(),moxVedaConfig.getAuthHeaderValue(),true);

        // Assert
        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap());
        assertEquals(2, result.size());
    }

    @Test
    void testCallLanguageAPI() {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Mock behavior of resolve and adaptTo(Node.class)
        when(resourceResolver.resolve(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
        // Arrange
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty(STATUS_CODE, "500");
        mockResponse.addProperty(RESPONSE, ERROR_MESSAGE);

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getSiteRootPath()).thenReturn("test");
        when(moxVedaConfig.getHdfcPWSDomainURL()).thenReturn(EXAMPLE_COM);
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn(AUTHORIZATION);
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn(BEARER_TOKEN);
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn(API_EXAMPLE_COM);
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count

        when(resource.adaptTo(Node.class)).thenReturn(node);
        ValueMap valueMap = mock(ValueMap.class);
        when(resource.getValueMap()).thenReturn(valueMap);
        when(valueMap.containsKey(ENABLE_TRANSLATION)).thenReturn(true);
        when(valueMap.get(ENABLE_TRANSLATION)).thenReturn("true");

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap()))
                .thenReturn(mockResponse);
        String nodeName="test";
        JsonObject requestObject=new JsonObject();
        JsonArray jsonUrl=new JsonArray();
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        JsonArray jsonlanguages=new JsonArray();
        jsonlanguages.add(HINDI);
        jsonlanguages.add(ENGLISH);
        requestObject.add("url",jsonUrl);
        requestObject.add(LANGUAGES,jsonlanguages);
        // Act
        JsonObject result = moxVedaAPIService.callLanguageAPI( requestObject, nodeName,moxVedaConfig.getAPIURL(),moxVedaConfig.getAuthHeaderKey(),moxVedaConfig.getAuthHeaderValue(),true);

        //  Assert
        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap());
        assertEquals(2, result.size());
    }

    @Test
    void testCallLanguageAPIException() {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Mock behavior of resolve and adaptTo(Node.class)
        when(resourceResolver.resolve(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
        // Arrange
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty(STATUS_CODE, "500");
        mockResponse.addProperty(RESPONSE, ERROR_MESSAGE);

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getSiteRootPath()).thenReturn("test");
        when(moxVedaConfig.getHdfcPWSDomainURL()).thenReturn(EXAMPLE_COM);
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn(AUTHORIZATION);
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn(BEARER_TOKEN);
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn(API_EXAMPLE_COM);
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count
        ValueMap valueMap = mock(ValueMap.class);
        when(resource.getValueMap()).thenReturn(valueMap);
        when(valueMap.containsKey(ENABLE_TRANSLATION)).thenReturn(true);
        when(valueMap.get(ENABLE_TRANSLATION)).thenReturn("true");
        String nodeName="test";
        JsonObject requestObject=new JsonObject();
        JsonArray jsonUrl=new JsonArray();
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        JsonArray jsonlanguages=new JsonArray();
        jsonlanguages.add(HINDI);
        jsonlanguages.add(ENGLISH);
        requestObject.add("url",jsonUrl);
        requestObject.add(LANGUAGES,jsonlanguages);
        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap()))
                .thenReturn(mockResponse);

        // Act
        JsonObject result = moxVedaAPIService.callLanguageAPI( requestObject, nodeName,moxVedaConfig.getAPIURL(),moxVedaConfig.getAuthHeaderKey(),moxVedaConfig.getAuthHeaderValue(),true);

        //   Assert
        verify(httpService).executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap());
        assertEquals(2, result.size());
    }
    @Test
    void testCallCheckValue() {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Mock behavior of resolve and adaptTo(Node.class)
        when(resourceResolver.resolve(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
        // Arrange
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty(STATUS_CODE, "500");
        mockResponse.addProperty(RESPONSE, ERROR_MESSAGE);

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getSiteRootPath()).thenReturn("test");
        when(moxVedaConfig.getHdfcPWSDomainURL()).thenReturn(EXAMPLE_COM);
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn(AUTHORIZATION);
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn(BEARER_TOKEN);
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn(API_EXAMPLE_COM);
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count

        when(resource.adaptTo(Node.class)).thenReturn(node);
        ValueMap valueMap = mock(ValueMap.class);
        when(resource.getValueMap()).thenReturn(valueMap);
        when(valueMap.containsKey(ENABLE_TRANSLATION)).thenReturn(true);
        when(valueMap.get(ENABLE_TRANSLATION)).thenReturn("true");

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap()))
                .thenReturn(mockResponse);
        String nodeName="test";
        JsonObject requestObject=new JsonObject();
        JsonArray jsonUrl=new JsonArray();
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        JsonArray jsonlanguages=new JsonArray();
        jsonlanguages.add(HINDI);
        jsonlanguages.add(ENGLISH);
        requestObject.add("url",jsonUrl);
        requestObject.add(LANGUAGES,jsonlanguages);
        // Act
        JsonObject result = moxVedaAPIService.callLanguageAPI( requestObject, nodeName,moxVedaConfig.getAPIURL(),moxVedaConfig.getAuthHeaderKey(),moxVedaConfig.getAuthHeaderValue(),true);

        //  Assert
        assertEquals(2, result.size());
    }
    @Test
    void testCallCheckValueGetHomePagePath() {
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        // Mock behavior of resolve and adaptTo(Node.class)
        when(resourceResolver.resolve(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
        // Arrange
        String path = API_LANGUAGE_FRENCH_COUNT10;
        JsonObject mockResponse = new JsonObject();
        mockResponse.addProperty(STATUS_CODE, "500");
        mockResponse.addProperty(RESPONSE, ERROR_MESSAGE);

        // Mock moxVedaConfig methods
        when(moxVedaConfig.getHomePagePath()).thenReturn(path);
        when(moxVedaConfig.getSiteRootPath()).thenReturn("test");
        when(moxVedaConfig.getHdfcPWSDomainURL()).thenReturn(EXAMPLE_COM);
        when(moxVedaConfig.getAuthHeaderKey()).thenReturn(AUTHORIZATION);
        when(moxVedaConfig.getAuthHeaderValue()).thenReturn(BEARER_TOKEN);
        when(moxVedaConfig.getAPIMethod()).thenReturn("POST");
        when(moxVedaConfig.getAPIURL()).thenReturn(API_EXAMPLE_COM);
        when(moxVedaConfig.getCount()).thenReturn("10"); // Assuming a default count
 //       when(resourceResolver.resolve(moxVedaConfig.getAPIPath())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        ValueMap valueMap = mock(ValueMap.class);
        when(resource.getValueMap()).thenReturn(valueMap);
        when(valueMap.containsKey(ENABLE_TRANSLATION)).thenReturn(true);
        when(valueMap.get(ENABLE_TRANSLATION)).thenReturn("true");

        // Mock httpService executeHTTPCall method
        when(httpService.executeHTTPCall(eq("POST"), anyString(), eq(API_EXAMPLE_COM), anyMap()))
                .thenReturn(mockResponse);
        String nodeName="test";
        JsonObject requestObject=new JsonObject();
        JsonArray jsonUrl=new JsonArray();
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        jsonUrl.add(URL_API);
        JsonArray jsonlanguages=new JsonArray();
        jsonlanguages.add(HINDI);
        jsonlanguages.add(ENGLISH);
        requestObject.add("url",jsonUrl);
        requestObject.add(LANGUAGES,jsonlanguages);
        // Act
        JsonObject result = moxVedaAPIService.callLanguageAPI( requestObject, nodeName,moxVedaConfig.getAPIURL(),moxVedaConfig.getAuthHeaderKey(),moxVedaConfig.getAuthHeaderValue(),true);

        //  Assert
        assertEquals(2, result.size());
    }

    @Test
     void testDeleteMoxVedaUrl_NodeExists() throws Exception {
        // Setup mock behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.resolve("/some/api/path")).thenReturn(resource);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resource.adaptTo(Node.class)).thenReturn(node);

        String inputPath = "/some/path";
        when(node.hasNode("some-path")).thenReturn(true);

        // Execute the method
        moxVedaAPIService.deleteMoxVedaUrl(inputPath);

        // Validate that the node's remove method was not called
        verify(node, never()).remove();
        verify(session, never()).save();
    }

}
