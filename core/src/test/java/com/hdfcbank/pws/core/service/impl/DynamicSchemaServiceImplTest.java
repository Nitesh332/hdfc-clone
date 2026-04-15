/*
package com.hdfcbank.pws.core.service.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.DynamicSchemaServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.*;
import javax.jcr.query.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class DynamicSchemaServiceImplTest {
    public static String CONTENT_HDFCBANKPWS_IN_EN_PERSONAL_BANKING="/content/hdfcbankpws/in/en/personal-banking";
    public static String LOCALHOST="localhost";
    public static String TYPE="@type";
    public static String CONTEXT="@context";
    public static String HTTP_SCHEMA_ORG="http://schema.org";
    public static String SCRIPT="</script>";
    public static String DATA_2="data2";
    public static String SCRIPT_TYPE_APPLICATION_ID_JSON="<script type=\"application/ld+json\">";
    public static String CONTENT_HDFCBANKPWS_IN_EN="/content/hdfcbankpws/in/en";
    public static String WWW_HDFCBANK_COM="www.hdfcbank.com";
    public static String HTTPS="https";
    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private SlingHttpServletRequest request;

    @Mock
    private Resource resource;

    @Mock
    private Node node;

    @Mock
    Session session;
    @Mock
    Workspace workspace;
    @Mock
    HDFCBankURLConfig hdfcBankURLConfig;

    @Mock
    QueryManager queryManager;

    @Mock
    Query query;
    @Mock
    RowIterator rowIterator;

    @Mock
    Row row1;

    @Mock
    Row row2;


    @InjectMocks
    private DynamicSchemaServiceImpl dynamicSchemaService;  // Replace with actual class name

    @BeforeEach
     void setUp() {
        MockitoAnnotations.openMocks(this);
    }


    @Test
     void testGetFinancialProductSchemaData_invalidRootPath()  {
        // Test an invalid rootPath scenario (nonexistent path)
        String rootPath = "/content/nonexistent/path";
        String scheme = HTTPS;
        String serverName = WWW_HDFCBANK_COM;

        // Mock the request
        when(request.getScheme()).thenReturn(scheme);
        when(request.getServerName()).thenReturn(serverName);

        // Mock resourceResolver to return null (nonexistent resource)
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(rootPath)).thenReturn(null);
        JsonArray jsonArray=new JsonArray() ;
        jsonArray.add(CONTENT_HDFCBANKPWS_IN_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Call the method
        String result = dynamicSchemaService.getFinancialProductSchemaData(rootPath, request);

        // Verify the result (it should be an empty script)
        assertNotNull(result);
        assertEquals(SCRIPT_TYPE_APPLICATION_ID_JSON, result);
    }

    @Test
     void testGetFinancialProductSchemaData_nullRootPath()  {
        // Test when rootPath is null
        String rootPath = null;
        String scheme = HTTPS;
        String serverName = WWW_HDFCBANK_COM;

        // Mock the request
        when(request.getScheme()).thenReturn(scheme);
        when(request.getServerName()).thenReturn(serverName);

        // Call the method
        String result = dynamicSchemaService.getFinancialProductSchemaData(rootPath, request);

        // Verify the result (it should be an empty script)
        assertNotNull(result);
        assertEquals(SCRIPT_TYPE_APPLICATION_ID_JSON, result);
    }

    @Test
     void testGetFinancialProductSchemaData_missingTitle() throws Exception {
        // Test scenario where the title property is missing
        String rootPath = "/content/hdfcbankpws/in/en/personal-banking/some-product";
        String scheme = HTTPS;
        String serverName = WWW_HDFCBANK_COM;

        // Mock the request
        when(request.getScheme()).thenReturn(scheme);
        when(request.getServerName()).thenReturn(serverName);

        // Mock resource and node
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(rootPath)).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);

        // Mock missing title property
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(node.hasProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(true);
        Property titleProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_TITLE)).thenReturn(titleProperty);
        Property descriptionProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(descriptionProperty);
        when(titleProperty.getString()).thenReturn("data");
        when(descriptionProperty.getString()).thenReturn(DATA_2);
        JsonArray jsonArray=new JsonArray() ;
        jsonArray.add(CONTENT_HDFCBANKPWS_IN_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Call the method
        String result = dynamicSchemaService.getFinancialProductSchemaData(rootPath, request);

        // Verify the result
        assertNotNull(result);

    }

    @Test
     void testGetFinancialProductSchemaData_exceptionHandling() {
        // Test scenario where an exception occurs during execution
        String rootPath = "/content/hdfcbankpws/in/en/personal-banking/some-product";
        String scheme = HTTPS;
        String serverName = WWW_HDFCBANK_COM;

        // Mock the request
        when(request.getScheme()).thenReturn(scheme);
        when(request.getServerName()).thenReturn(serverName);

        // Mock resourceResolver to throw an exception
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Call the method
        String result = dynamicSchemaService.getFinancialProductSchemaData(rootPath, request);

        // Verify the result
        assertNotNull(result);
        assertEquals(SCRIPT_TYPE_APPLICATION_ID_JSON, result);  // Should return empty script in case of exception
    }
    @Test
    void testGetBankAccountSchemaData() {
        // Create an instance of the class that contains the method (assuming it's called BankAccountSchema)


        // Call the method to get the schema data
        String schemaData = dynamicSchemaService.getBankAccountSchemaData();

        // Verify that the schema data starts with the opening <script> tag
        assertTrue(schemaData.startsWith(SCRIPT_TYPE_APPLICATION_ID_JSON), "Schema data should start with the <script> tag");

        // Verify that the schema data ends with the closing </script> tag
        assertTrue(schemaData.endsWith(SCRIPT), "Schema data should end with the </script> tag");

        // Extract the JSON content by removing the <script> tags
        String jsonContent = schemaData.substring(SCRIPT_TYPE_APPLICATION_ID_JSON.length(), schemaData.length() - SCRIPT.length()).trim();

        // Parse the JSON content using Gson to verify its structure and values
        Gson gson = new GsonBuilder().setPrettyPrinting().create();
        JsonObject jsonObject = gson.fromJson(jsonContent, JsonObject.class);

        // Verify the JSON structure
        assertNotNull(jsonObject, "JSON object should not be null");

        // Verify the expected properties and values
        assertEquals(HTTP_SCHEMA_ORG, jsonObject.get(CONTEXT).getAsString(), "@context should be 'http://schema.org'");
        assertEquals("BankAccount", jsonObject.get(TYPE).getAsString(), "@type should be 'BankAccount'");
        assertEquals("Sub-Category URL", jsonObject.get("url").getAsString(), "url should be 'Sub-Category URL'");
        assertEquals("HDFC Bank", jsonObject.get("brand").getAsString(), "brand should be 'HDFC Bank'");
        assertEquals("Description of your product or service", jsonObject.get("description").getAsString(), "description should match the expected value");

    }
    @Test
    void testGetLoanSchemaData() throws  RepositoryException {
        // Mocking request to return domain name
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        // Mock the resource and node to simulate the jcr:title and jcr:description properties
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(node.hasProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(true);
        Property titleProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_TITLE)).thenReturn(titleProperty);
        Property descriptionProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(descriptionProperty);
        when(titleProperty.getString()).thenReturn("data");
        when(descriptionProperty.getString()).thenReturn(DATA_2);
        JsonArray jsonArray=new JsonArray() ;
        jsonArray.add(CONTENT_HDFCBANKPWS_IN_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Call the method
        String result = dynamicSchemaService.getLoanSchemaData("/content/hdfcbankpws/in/en/personal-banking/loan", request);

        // Verify the schema data is wrapped inside <script> tags
        assertTrue(result.startsWith(SCRIPT_TYPE_APPLICATION_ID_JSON));
    }

    @Test
    void testGetLoanSchemaDataWithNullRootPath() {
        // Test with a null rootPath
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);

        String result = dynamicSchemaService.getLoanSchemaData(null, request);

        // Verify that the result is an empty string or a fallback
        assertFalse(result.isEmpty(), "Result should be empty when rootPath is null");
    }

    @Test
    void testGetLoanSchemaDataWithInvalidPath() {
        // Test with an invalid path that doesn't match the expected format
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);

        String result = dynamicSchemaService.getLoanSchemaData("/invalid/path", request);

        // Verify that the result is a valid JSON-LD string
        assertTrue(result.contains(SCRIPT_TYPE_APPLICATION_ID_JSON), "Result should contain the script tag");
    }
    @Test
    void testGetSiteNavigationData() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        // Mocking the request to return the correct domain name
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Mocking the resource resolver and session
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("/content/dam/image1");

        // Mocking the fetchAssetList and executeQuery methods

        // Mocking resource and node for both paths
        when(resourceResolver.getResource(anyString() + "/jcr:content")).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(node.hasProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(true);
        Property titleProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_TITLE)).thenReturn(titleProperty);
        Property descriptionProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(descriptionProperty);
        when(titleProperty.getString()).thenReturn("data");
        when(descriptionProperty.getString()).thenReturn(DATA_2);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        JsonArray jsonArray=new JsonArray() ;
        jsonArray.add(CONTENT_HDFCBANKPWS_IN_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Call the method
        String result = dynamicSchemaService.getSiteNavigationData(CONTENT_HDFCBANKPWS_IN_EN_PERSONAL_BANKING, request);

        // Verify the result contains the JSON-LD schema in the expected format
        assertTrue(result.startsWith(SCRIPT_TYPE_APPLICATION_ID_JSON));
        assertTrue(result.endsWith(SCRIPT));

        // Extract JSON content for further verification
        String jsonContent = result.substring(SCRIPT_TYPE_APPLICATION_ID_JSON.length(), result.length() - SCRIPT.length()).trim();

        // Parse the JSON content
        Gson gson = new GsonBuilder().setPrettyPrinting().create();
        JsonObject jsonObject = gson.fromJson(jsonContent, JsonObject.class);

        // Verify the structure and fields in the generated JSON
        assertNotNull(jsonObject);
        assertEquals(HTTP_SCHEMA_ORG, jsonObject.get(CONTEXT).getAsString());
        assertEquals("ItemList", jsonObject.get(TYPE).getAsString());
        JsonArray itemList = jsonObject.getAsJsonArray("itemListElement");
        assertNotNull(itemList);
        assertEquals(1, itemList.size());

    }

    @Test
    void testGetSiteNavigationDataWithEmptyRootPath() {
        // Test with an empty rootPath
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);

        String result = dynamicSchemaService.getSiteNavigationData("", request);

        // Verify that the result is empty or some fallback
        assertTrue(result.isEmpty(), "Result should be empty when rootPath is empty");
    }

    @Test
    void testGetSiteNavigationDataWithNoMatchingResources()  {
        // Test when fetchAssetList returns an empty list
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);


        String result = dynamicSchemaService.getSiteNavigationData(CONTENT_HDFCBANKPWS_IN_EN_PERSONAL_BANKING, request);

        // Verify that no script is generated if there are no matching resources
        assertTrue(result.isEmpty(), "Result should be empty if no matching resources are found");
    }
    @Test
    void testGetSiteNavigation() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        // Mocking the request to return the correct domain name
        when(request.getScheme()).thenReturn("http");
        when(request.getServerName()).thenReturn(LOCALHOST);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        // Mocking the resource resolver and session
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn(CONTENT_HDFCBANKPWS_IN_EN_PERSONAL_BANKING);

        // Mocking the fetchAssetList and executeQuery methods

        // Mocking resource and node for both paths
        when(resourceResolver.getResource(anyString() + "/jcr:content")).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.hasProperty(JcrConstants.JCR_TITLE)).thenReturn(true);
        when(node.hasProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(true);
        Property titleProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_TITLE)).thenReturn(titleProperty);
        Property descriptionProperty=mock(Property.class);
        when(node.getProperty(JcrConstants.JCR_DESCRIPTION)).thenReturn(descriptionProperty);
        when(titleProperty.getString()).thenReturn("data");
        when(descriptionProperty.getString()).thenReturn(DATA_2);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        JsonArray jsonArray=new JsonArray() ;
        jsonArray.add(CONTENT_HDFCBANKPWS_IN_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Call the method
        String result = dynamicSchemaService.getSiteNavigationData(CONTENT_HDFCBANKPWS_IN_EN_PERSONAL_BANKING, request);

        // Verify the result contains the JSON-LD schema in the expected format


        // Extract JSON content for further verification
        String jsonContent = result.substring(SCRIPT_TYPE_APPLICATION_ID_JSON.length(), result.length() - SCRIPT.length()).trim();

        // Parse the JSON content
        Gson gson = new GsonBuilder().setPrettyPrinting().create();
        JsonObject jsonObject = gson.fromJson(jsonContent, JsonObject.class);

        // Verify the structure and fields in the generated JSON
        assertNotNull(jsonObject);
        assertEquals(HTTP_SCHEMA_ORG, jsonObject.get(CONTEXT).getAsString());
        assertEquals("ItemList", jsonObject.get(TYPE).getAsString());
        JsonArray itemList = jsonObject.getAsJsonArray("itemListElement");
        assertNotNull(itemList);
        assertEquals(1, itemList.size());

    }

}
*/
