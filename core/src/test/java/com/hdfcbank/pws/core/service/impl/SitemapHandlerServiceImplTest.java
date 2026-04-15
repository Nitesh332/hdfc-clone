package com.hdfcbank.pws.core.service.impl;

import com.day.cq.wcm.api.NameConstants;
import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.google.gson.JsonArray;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.SitemapHandlerServiceImpl;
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
import java.util.Calendar;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.mockito.Mockito.times;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class SitemapHandlerServiceImplTest {
    public static String CONTENT_PERSONAL_BANKING_DATA="/content/hdfcbankpws/en/personal-banking/data";
    public static String SPANISH="spanish";
    public static String ENABLE_TRANSLATION="enableTranslation";
    public static String FALSE="false";
    public static String EXCLUDE_PAGE="excludePage";
    public static String TEST_PROPERTY="testProperty";
    public static String VALUE3="value3";
    public static String VALUE2="value2";
    public static String VALUE1="value1";
    public static String CONTENT_PERSONAL_BANKING="/content/hdfcbankpws/en/personal-banking";
    public static String CONTENT_HDFCBANKPWS_EN="/content/hdfcbankpws/en";
    public static String ENGLISH="english";
    @Mock
    private MoxVedaConfig moxVedaConfig;

    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    SlingHttpServletRequest request;
    @Mock
    private Resource resource;
    @Mock
    private Node node;

    @Mock
    private Node responseNode;

    @Mock
    Property requestProperty;


    @Mock
    private Session session;
    @Mock
    private NodeIterator nodeIterator;


    @Mock
    HDFCBankURLConfig hdfcBankURLConfig;

    @Mock
    PageManager pageManager;

    @Mock
    Workspace workspace;

    @Mock
    QueryManager queryManager;



    @Mock
    Query query;

    @Mock
    Page page;


    @InjectMocks
    private SitemapHandlerServiceImpl sitemapHandlerService;

    @BeforeEach
    void setup() {
        MockitoAnnotations.openMocks(this);
    }


    @Test
    void testGetPdpPageUrls_ValidPage_ExcludePageFalse() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        StringBuilder xmlStringBuilder = new StringBuilder();
        Calendar calendar = Calendar.getInstance();
        calendar.set(2024, Calendar.JANUARY, 1);
        JsonArray jsonArrayURL = new JsonArray();
        jsonArrayURL.add(CONTENT_PERSONAL_BANKING);
        jsonArrayURL.add(CONTENT_HDFCBANKPWS_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArrayURL);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(page.getContentResource()).thenReturn(resource);
        when(resource.getPath()).thenReturn("/content/data/content/data/content/data");
        when(session.getNode(anyString())).thenReturn(node);
        when(session.getWorkspace()).thenReturn(workspace);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        JsonArray jsonArray = new JsonArray();
        jsonArray.add("hindi");
        jsonArray.add("marathi");
        when(moxVedaConfig.getLanguages()).thenReturn(jsonArray);
        when(node.getProperty(NameConstants.PN_PAGE_LAST_MOD)).thenReturn(requestProperty);
        when(queryResult.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true).thenReturn(false);
        when(nodeIterator.nextNode()).thenReturn(responseNode);
        Node parentNode = mock(Node.class);
        when(responseNode.getParent()).thenReturn(parentNode);
        when(parentNode.getPath()).thenReturn("/content/data/content/data");
        when(requestProperty.getDate()).thenReturn(calendar);
        when(page.getPath()).thenReturn("/content/hdfcbankpws/in/en/personal-banking");
        when(responseNode.getPath()).thenReturn("/content/hdfcbankpws/in/en");
        sitemapHandlerService.getPdpPageUrls(page, xmlStringBuilder, "", "/content/pdpNode", "en");

        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() is called
        verify(session, times(1)).logout();  // Ensure session.logout() is called
    }

    @Test
    void testGetPdpPageUrls_ValidPage_ExcludePageTrue() throws RepositoryException {
        QueryResult queryResult = mock(QueryResult.class);
        StringBuilder xmlStringBuilder = new StringBuilder();
        Calendar calendar = Calendar.getInstance();
        calendar.set(2024, Calendar.JANUARY, 1);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(page.getContentResource()).thenReturn(resource);
        when(resource.getPath()).thenReturn("/content/data/content/data/content/data");
        when(session.getNode(anyString())).thenReturn(node);
        when(session.getWorkspace()).thenReturn(workspace);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        JsonArray jsonArray = new JsonArray();
        jsonArray.add("hindi");
        jsonArray.add(ENGLISH);
        when(moxVedaConfig.getLanguages()).thenReturn(jsonArray);
        JsonArray jsonArrayURL = new JsonArray();
        jsonArrayURL.add(CONTENT_PERSONAL_BANKING);
        jsonArrayURL.add(CONTENT_HDFCBANKPWS_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArrayURL);
        when(node.getProperty(NameConstants.PN_PAGE_LAST_MOD)).thenReturn(requestProperty);
        when(queryResult.getNodes()).thenReturn(nodeIterator);
        when(nodeIterator.hasNext()).thenReturn(true).thenReturn(false);
        when(nodeIterator.nextNode()).thenReturn(responseNode);
        Node parentNode = mock(Node.class);
        when(responseNode.getParent()).thenReturn(parentNode);
        when(parentNode.getPath()).thenReturn("/content/data/content/data");
        when(requestProperty.getDate()).thenReturn(calendar);
        when(page.getPath()).thenReturn("/content/hdfcbankpws/in/en/personal");
        when(responseNode.getPath()).thenReturn("/content/hdfcbankpws/in/en");
        sitemapHandlerService.getPdpPageUrls(page, xmlStringBuilder, "", "/content/pdpNode", ENGLISH);

        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() is called
        verify(session, times(1)).logout();  // Ensure session.logout() is called
    }

    @Test
    void testIsValueInJsonArray_Found() {
        // Create a JsonArray with sample data
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(VALUE1);
        jsonArray.add(VALUE2);
        jsonArray.add(VALUE3);

        // Test for value that is present
        String valueToCheck = VALUE2;

        // Call the method
        boolean result = sitemapHandlerService.isValueInJsonArray(jsonArray, valueToCheck);

        // Assert that the value is found
        assertTrue(result);
    }

    @Test
    void testIsValueInJsonArray_NotFound() {
        // Create a JsonArray with sample data
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(VALUE1);
        jsonArray.add(VALUE2);
        jsonArray.add(VALUE3);

        // Test for value that is not present
        String valueToCheck = "value4";

        // Call the method
        boolean result = sitemapHandlerService.isValueInJsonArray(jsonArray, valueToCheck);

        // Assert that the value is not found
        assertFalse(result);
    }

    @Test
    void testIsValueInJsonArray_EmptyArray() {
        // Create an empty JsonArray
        JsonArray jsonArray = new JsonArray();

        // Test for any value
        String valueToCheck = VALUE1;

        // Call the method
        boolean result = sitemapHandlerService.isValueInJsonArray(jsonArray, valueToCheck);

        // Assert that the value is not found in an empty array
        assertFalse(result);
    }

    @Test
    void testIsValueInJsonArray_EmptyString() {
        // Create a JsonArray with sample data
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(VALUE1);
        jsonArray.add(VALUE2);
        jsonArray.add(VALUE3);

        // Test for empty valueToCheck
        String valueToCheck = "";

        // Call the method
        boolean result = sitemapHandlerService.isValueInJsonArray(jsonArray, valueToCheck);

        // Assert that the method returns true for an empty string
        assertTrue(result);
    }

    @Test
    void testIsLanguages_Found() {
        // Create a JsonArray with sample data
        JsonArray jsonArray = new JsonArray();
        jsonArray.add("en");
        jsonArray.add("fr");
        jsonArray.add("es");

        // Test for language that is present
        String valueToCheck = "fr";

        // Call the method
        boolean result = sitemapHandlerService.isLanguages(jsonArray, valueToCheck);

        // Assert that the value is found
        assertTrue(result);
    }

    @Test
    void testIsLanguages_NotFound() {
        // Create a JsonArray with sample data
        JsonArray jsonArray = new JsonArray();
        jsonArray.add("en");
        jsonArray.add("fr");
        jsonArray.add("es");

        // Test for language that is not present
        String valueToCheck = "de";

        // Call the method
        boolean result = sitemapHandlerService.isLanguages(jsonArray, valueToCheck);

        // Assert that the value is not found
        assertFalse(result);
    }

    @Test
    void testIsLanguages_EmptyArray() {
        // Create an empty JsonArray
        JsonArray jsonArray = new JsonArray();

        // Test for any value
        String valueToCheck = "en";

        // Call the method
        boolean result = sitemapHandlerService.isLanguages(jsonArray, valueToCheck);

        // Assert that the value is not found in an empty array
        assertFalse(result);
    }

    @Test
    void testIsLanguages_EmptyString() {
        // Create a JsonArray with sample data
        JsonArray jsonArray = new JsonArray();
        jsonArray.add("en");
        jsonArray.add("fr");
        jsonArray.add("es");

        // Test for empty valueToCheck
        String valueToCheck = "";

        // Call the method
        boolean result = sitemapHandlerService.isLanguages(jsonArray, valueToCheck);

        // Assert that the method returns false for an empty string (empty string is not a valid language)
        assertFalse(result);
    }


    @Test
    void testCheckLanguages_withValidLanguage() {
        // Arrange: Set up a mocked JsonArray
        JsonArray languages = new JsonArray();
        languages.add("en");
        languages.add("fr");
        languages.add("de");

        // Mock the behavior of moxVedaConfig.getLanguages()
        when(moxVedaConfig.getLanguages()).thenReturn(languages);

        // Act: Test the method with a valid language value
        boolean result = sitemapHandlerService.checkLanguages("fr");

        assertTrue(result);
    }

    @Test
    void testCheckLanguages_withInvalidLanguage() {
        // Arrange: Set up a mocked JsonArray
        JsonArray languages = new JsonArray();
        languages.add("en");
        languages.add("fr");
        languages.add("de");

        // Mock the behavior of moxVedaConfig.getLanguages()
        when(moxVedaConfig.getLanguages()).thenReturn(languages);

        // Act: Test the method with a language not in the list
        boolean result = sitemapHandlerService.checkLanguages("es");

        // Assert: The method should return false as "es" is not in the list
        assertFalse(result);
    }

    @Test
    void testCheckLanguages_withEmptyLanguageList() {
        // Arrange: Set up a mocked empty JsonArray
        JsonArray languages = new JsonArray(); // Empty array

        // Mock the behavior of moxVedaConfig.getLanguages()
        when(moxVedaConfig.getLanguages()).thenReturn(languages);

        // Act: Test with a valueToCheck (this should return false as the array is empty)
        boolean result = sitemapHandlerService.checkLanguages("fr");

        // Assert: The method should return false as the language list is empty
        assertFalse(result);
    }

    @Test
    void testCheckLanguages_withEmptyLanguage() {
        // Arrange: Set up a mocked JsonArray

        // Act: Test with an empty valueToCheck
        boolean result = sitemapHandlerService.checkLanguages("");

        // Assert: The method should return false as the valueToCheck is empty
        assertFalse(result);
    }

    @Test
    void testGetNodePropertyWithProperty() throws RepositoryException {
        // Arrange: Mock the behavior when the property exists
        when(session.getNode("/content/test")).thenReturn(node);
        when(node.hasProperty(TEST_PROPERTY)).thenReturn(true);
        when(node.getProperty(TEST_PROPERTY)).thenReturn(requestProperty);
        when(requestProperty.getString()).thenReturn("testValue");

        // Act: Call the method under test
        String result = sitemapHandlerService.getNodeProperty(session, "/content/test", TEST_PROPERTY, "defaultValue");

        // Assert: The method should return the property value
        assertEquals("testValue", result);
    }


    @Test
    void testGetNodePropertyWithInvalidNodePath() throws RepositoryException {
        // Arrange: Mock a situation where the node does not exist
        when(session.getNode("/invalid/path")).thenThrow(new PathNotFoundException("Node not found"));

        // Act & Assert: The method should throw a RepositoryException for an invalid path
        try {
            sitemapHandlerService.getNodeProperty(session, "/invalid/path", TEST_PROPERTY, "defaultValue");
            fail("Expected RepositoryException to be thrown");
        } catch (RepositoryException e) {
            assertTrue(e instanceof PathNotFoundException);
        }
    }

    @Test
    void testIsPageExcludedWithExcludePageTrue() throws RepositoryException {
        // Arrange: The excludePage is true
        when(node.hasProperty(EXCLUDE_PAGE)).thenReturn(true);
        when(node.getProperty(EXCLUDE_PAGE)).thenReturn(mock(Property.class));
        when(node.getProperty(EXCLUDE_PAGE).getString()).thenReturn("true");

        // Act: Call the method under test
        boolean result = sitemapHandlerService.isPageExcluded(node, ENGLISH);

        // Assert: The page should be excluded
        assertTrue(result);
    }

    @Test
    void testIsPageExcludedWithExcludePageFalseAndEnglishLanguage() throws RepositoryException {
        // Arrange: The excludePage is not true and language is english
        when(node.hasProperty(EXCLUDE_PAGE)).thenReturn(true);
        when(node.getProperty(EXCLUDE_PAGE)).thenReturn(mock(Property.class));
        when(node.getProperty(EXCLUDE_PAGE).getString()).thenReturn(FALSE);
        // Act: Call the method under test
        boolean result = sitemapHandlerService.isPageExcluded(node, ENGLISH);

        // Assert: The page should not be excluded
        assertFalse(result);
    }

    @Test
    void testIsPageExcludedWithExcludePageFalseAndNonEnglishLanguageAndEnableTranslationFalse() throws RepositoryException {
        // Arrange: The excludePage is false, language is not english, and enableTranslation is false
        when(node.hasProperty(EXCLUDE_PAGE)).thenReturn(true);
        when(node.getProperty(EXCLUDE_PAGE)).thenReturn(mock(Property.class));
        when(node.getProperty(EXCLUDE_PAGE).getString()).thenReturn(FALSE);
        when(node.hasProperty(ENABLE_TRANSLATION)).thenReturn(true);
        when(node.getProperty(ENABLE_TRANSLATION)).thenReturn(mock(Property.class));
        when(node.getProperty(ENABLE_TRANSLATION).getString()).thenReturn(FALSE);

        // Act: Call the method under test
        boolean result = sitemapHandlerService.isPageExcluded(node, SPANISH);

        // Assert: The page should be excluded
        assertTrue(result);
    }

    @Test
    void testIsPageExcludedWithExcludePageFalseAndNonEnglishLanguageAndEnableTranslationTrue() throws RepositoryException {
        // Arrange: The excludePage is false, language is not english, and enableTranslation is true
        when(node.hasProperty(EXCLUDE_PAGE)).thenReturn(true);
        when(node.getProperty(EXCLUDE_PAGE)).thenReturn(mock(Property.class));
        when(node.getProperty(EXCLUDE_PAGE).getString()).thenReturn(FALSE);
        when(node.hasProperty(ENABLE_TRANSLATION)).thenReturn(true);
        when(node.getProperty(ENABLE_TRANSLATION)).thenReturn(mock(Property.class));
        when(node.getProperty(ENABLE_TRANSLATION).getString()).thenReturn("true");

        // Act: Call the method under test
        boolean result = sitemapHandlerService.isPageExcluded(node, SPANISH);

        // Assert: The page should not be excluded
        assertFalse(result);
    }

    @Test
    void testIsPageExcludedWithNoExcludePageAndNoEnableTranslation() throws RepositoryException {
        // Arrange: The excludePage is not set and the enableTranslation is not set
        when(node.hasProperty(EXCLUDE_PAGE)).thenReturn(false);

        // Act: Call the method under test
        boolean result = sitemapHandlerService.isPageExcluded(node, ENGLISH);

        // Assert: The page should not be excluded because there is no `excludePage` or `enableTranslation`
        assertFalse(result);
    }

    @Test
    void testIsPageExcludedWithEmptyExcludePageAndLanguageCheck() throws RepositoryException {
        // Arrange: The excludePage is not set and language is spanish
        when(node.hasProperty(EXCLUDE_PAGE)).thenReturn(false);
        when(node.hasProperty(ENABLE_TRANSLATION)).thenReturn(true);
        when(node.getProperty(ENABLE_TRANSLATION)).thenReturn(mock(Property.class));
        when(node.getProperty(ENABLE_TRANSLATION).getString()).thenReturn(FALSE);

        // Act: Call the method under test
        boolean result = sitemapHandlerService.isPageExcluded(node, SPANISH);

        // Assert: The page should be excluded because enableTranslation is FALSE
        assertTrue(result);
    }

    @Test
    void testFormatPagePathLanguage() {
        // Arrange: Prepare test data and mock behavior
        String pagePath = CONTENT_PERSONAL_BANKING_DATA;
        String language = "";

        // Create a mock JsonArray to simulate the expected page paths
        JsonArray innerPagePaths = new JsonArray();
        innerPagePaths.add(CONTENT_PERSONAL_BANKING);
        innerPagePaths.add(CONTENT_HDFCBANKPWS_EN);

        // Mock the configuration method to return the mock JsonArray
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(innerPagePaths);

        // Act: Call the method under test
        String result = sitemapHandlerService.formatPagePath(pagePath, language);

        // Assert: The formatted path should not have a language prefix
        assertEquals("/data", result);
    }


    @Test
    void testFormatPagePathWithEnglishLanguage() {
        // Arrange: Page path and language as ENGLISH
        String pagePath = CONTENT_PERSONAL_BANKING_DATA;
        String language = ENGLISH;
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(CONTENT_PERSONAL_BANKING);
        jsonArray.add(CONTENT_HDFCBANKPWS_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Act: Call the method under test
        String result = sitemapHandlerService.formatPagePath(pagePath, language);

        // Assert: The formatted path should not have a language prefix
        assertEquals("/data", result);
    }

    @Test
    void testFormatPagePathWithNonEnglishLanguage() {
        // Arrange: Page path and language as SPANISH
        String pagePath = CONTENT_PERSONAL_BANKING_DATA;
        String language = SPANISH;
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(CONTENT_PERSONAL_BANKING);
        jsonArray.add(CONTENT_HDFCBANKPWS_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Act: Call the method under test
        String result = sitemapHandlerService.formatPagePath(pagePath, language);

        // Assert: The formatted path should have the language prefix
        assertEquals("/spanish/data", result);
    }

    @Test
    void testFormatPagePathWithLanguagePrefixAndBASEURL() {
        // Arrange: Page path starts with BASEURL and language as SPANISH
        String pagePath = CONTENT_PERSONAL_BANKING_DATA;
        String language = SPANISH;
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(CONTENT_PERSONAL_BANKING);
        jsonArray.add(CONTENT_HDFCBANKPWS_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Assuming Literals.BASEURL is "/content/hdfcbankpws"
        String expectedPath = "/spanish/data";

        // Act: Call the method under test
        String result = sitemapHandlerService.formatPagePath(pagePath, language);

        // Assert: The BASEURL should be removed and the language prefix should be added
        assertEquals(expectedPath, result);
    }

    @Test
    void testFormatPagePathWithBASEURL() {
        // Arrange: Page path starts with BASEURL and language as ENGLISH
        String pagePath = CONTENT_PERSONAL_BANKING;
        String language = ENGLISH;
        JsonArray jsonArray = new JsonArray();
        jsonArray.add(CONTENT_PERSONAL_BANKING);
        jsonArray.add(CONTENT_HDFCBANKPWS_EN);
        when(hdfcBankURLConfig.getInnerPagePath()).thenReturn(jsonArray);
        // Act: Call the method under test
        String result = sitemapHandlerService.formatPagePath(pagePath, language);

        // Assert: The BASEURL should be removed and no language prefix should be added
        assertEquals("", result);
    }

    @Test
    void testGetXMLDataWithValidLanguage() {
        // Arrange
        String pdpNodePath = CONTENT_PERSONAL_BANKING;
        String domainName = "http://example.com";
        String language = "en";
        JsonArray languages = new JsonArray();
        languages.add("en");
        languages.add("fr");
        languages.add("de");
        // When: isValueInJsonArray returns true
        when(request.getResourceResolver()).thenReturn(resourceResolver);
        when(moxVedaConfig.getLanguages()).thenReturn(languages);  // Mock valid languages
        when(resourceResolver.adaptTo(PageManager.class)).thenReturn(pageManager);

        // Act
        StringBuilder xmlOutput = sitemapHandlerService.getXMLData(request, pdpNodePath, domainName, language);

        // Assert
        assertNotNull(xmlOutput);
        assertTrue(xmlOutput.toString().contains("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">"));
        assertTrue(xmlOutput.toString().contains("</urlset>"));
        // Additional assertions for expected URL entries can be added if needed
    }
}
