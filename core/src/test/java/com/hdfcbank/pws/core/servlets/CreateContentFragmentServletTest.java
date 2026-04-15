package com.hdfcbank.pws.core.servlets;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.CreateContentFragmentService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.request.RequestParameter;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;

import static com.hdfcbank.pws.core.servlets.CreateContentFragmentServlet.*;
import static junitx.framework.Assert.assertFalse;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class CreateContentFragmentServletTest {

    public  static  String MODEL_PATH="modelPath";
    public static String PROPERTY_NAME="propertyName";
    public static String ROOT_PATH="rootPath";

    @InjectMocks
    CreateContentFragmentServlet createContentFragmentServlet;
    @Mock
    InputStream inputStream;
    @Mock
    ResourceHelper resourceHelper;
    @Mock
    ResourceResolver resourceResolver;

    @Mock
    Session session;
    @Mock
    SlingHttpServletRequest request;

    @Mock
    CreateContentFragmentService createContentFragmentService;

    @Mock
    SlingHttpServletResponse response;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.initMocks(this);
    }


    @Test
    void testValidateValue_EmptyRootPath() {
        String result = validateValue("", MODEL_PATH, PROPERTY_NAME, "true");
        assertEquals("rootPath is empty", result);
    }

    @Test
    void testValidateValue_EmptyModelContentFragmentPath() {
        String result = validateValue(ROOT_PATH, "", PROPERTY_NAME, "true");
        assertEquals("contentFragmentModel is empty", result);
    }

    @Test
    void testValidateValue_EmptyPropertyName() {
        String result = validateValue(ROOT_PATH, MODEL_PATH, "", "true");
        assertEquals("propertyName is empty", result);
    }

    @Test
    void testValidateValue_EmptyRequestVariationsStr() {
        String result = validateValue(ROOT_PATH, MODEL_PATH, PROPERTY_NAME, "");
        assertEquals("requestVariations is empty", result);
    }

    @Test
    void testValidateValue_InvalidBoolean() {
        String result = validateValue(ROOT_PATH, MODEL_PATH, PROPERTY_NAME, "invalid");
        assertEquals("Invalid value for requestVariations", result);
    }

    @Test
    void testValidateValue_Valid() {
        String result = validateValue(ROOT_PATH, MODEL_PATH, PROPERTY_NAME, "true");
        assertEquals("true", result);
    }

    @Test
    void testIsEmpty_NullValue() {
        assertTrue(isEmpty(null));
    }

    @Test
    void testIsEmpty_EmptyString() {
        assertTrue(isEmpty(""));
    }

    @Test
    void testIsEmpty_BlankString() {
        assertTrue(isEmpty("   "));
    }

    @Test
    void testIsEmpty_NonEmptyString() {
        assertFalse(isEmpty("abc"));
    }

    @Test
    void testIsValidBoolean_NullString() {
        assertFalse(isValidBoolean(null));
    }

    @Test
    void testIsValidBoolean_EmptyString() {
        assertFalse(isValidBoolean(""));
    }

    @Test
    void testIsValidBoolean_TrueString() {
        assertTrue(isValidBoolean("true"));
    }

    @Test
    void testIsValidBoolean_FalseString() {
        assertTrue(isValidBoolean("false"));
    }

    @Test
    void testIsValidBoolean_CaseInsensitiveTrue() {
        assertTrue(isValidBoolean("TRUE"));
    }

    @Test
    void testIsValidBoolean_CaseInsensitiveFalse() {
        assertTrue(isValidBoolean("FALSE"));
    }

    @Test
    void testIsValidBoolean_OtherString() {
        assertFalse(isValidBoolean("abc"));
    }

    @Test
    void testCreateCategory() throws RepositoryException {
        // Mock Session object
        Session session = mock(Session.class);
        // Test data
        String rootPath = "/content";
        String category = "testCategory";
        String subCategory = "testSubCategory";
        // Mock rootNodeData and subCategoryNode
        Node rootNodeData = mock(Node.class);
        Node folderNode = mock(Node.class);

        // Mocking behavior for session.getNode()
        when(session.getNode(anyString())).thenReturn(rootNodeData);
        when(rootNodeData.addNode(category, JcrResourceConstants.NT_SLING_FOLDER)).thenReturn(folderNode);
        when(folderNode.getPath()).thenReturn("data");

        // Call the method
        String result = createCategory(session, rootPath, category, subCategory);
        // Assert the result
        assertNotNull(result);
    }

    @Test
    void testCreateSubCategory() throws RepositoryException {
        // Mock Session object
        Session session = mock(Session.class);
        // Test data
        String rootPath = "/content";
        String category = "";
        String subCategory = "testSubCategory";
        // Mock rootNodeData and subCategoryNode
        Node rootNodeData = mock(Node.class);
        // Mocking behavior for session.getNode()
        when(session.getNode(anyString())).thenReturn(rootNodeData);
        when(rootNodeData.addNode(subCategory, JcrResourceConstants.NT_SLING_FOLDER)).thenReturn(rootNodeData);
        when(rootNodeData.getPath()).thenReturn("data");
        when(rootNodeData.hasNode(category)).thenReturn(true);

        // Call the method
        String result = createCategory(session, rootPath, category, subCategory);
        // Assert the result
        assertNotNull(result);
    }

    @Test
    void doPostTestWithInvalidFileExtension() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.txt");
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println("Error: Only .csv file is allowed.");
    }

    @Test
    void doPostTestWithNullFileExtension() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file");
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println("Error: Only .csv file is allowed.");
    }

    @Test
    void doPostTestWithRepositoryException() throws IOException, RepositoryException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(request.getParameter("category")).thenReturn("testCategory");
        when(request.getParameter("subCategory")).thenReturn("testSubCategory");
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        when(session.getNode("/path/to/root")).thenThrow(new RepositoryException("Test error"));
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(resourceResolver).close();
        verify(session).logout();
    }

    @Test
    void doPostTestWithoutCategory() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(request.getParameter("category")).thenReturn(null);
        when(request.getParameter("subCategory")).thenReturn(null);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        JsonArray jsonArray = new JsonArray();
        when(createContentFragmentService.storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn(jsonArray);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(createContentFragmentService).storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean());
        verify(resourceResolver).close();
        verify(session).logout();
    }

    @Test
    void doPostTestWithInvalidBoolean() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("invalid");
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println("Invalid value for requestVariations");
    }

    @Test
    void testCreateCategoryWithNullSession() throws RepositoryException {
        String result = createCategory(null, "/content", "category", "subCategory");
        assertEquals("/content", result);
    }

    @Test
    void testCreateCategoryWithEmptyCategory() throws RepositoryException {
        Session session = mock(Session.class);
        String rootPath = "/content";
        String category = "";
        String subCategory = "testSubCategory";
        Node rootNodeData = mock(Node.class);
        Node subCategoryNode = mock(Node.class);

        when(session.getNode(rootPath)).thenReturn(rootNodeData);
        when(rootNodeData.hasNode(category)).thenReturn(true);
        when(session.getNode(rootPath + "/" + category)).thenReturn(subCategoryNode);
        when(subCategoryNode.hasNode(subCategory)).thenReturn(false);
        when(subCategoryNode.addNode(subCategory, JcrResourceConstants.NT_SLING_FOLDER)).thenReturn(subCategoryNode);
        when(subCategoryNode.getPath()).thenReturn("/content/subCategory");

        String result = createCategory(session, rootPath, category, subCategory);
        assertNotNull(result);
        verify(session).save();
    }

    @Test
    void testCreateCategoryWithExistingCategoryAndSubCategory() throws RepositoryException {
        Session session = mock(Session.class);
        String rootPath = "/content";
        String category = "testCategory";
        String subCategory = "testSubCategory";
        Node rootNodeData = mock(Node.class);
        Node subCategoryNode = mock(Node.class);
        Node addedNode = mock(Node.class);

        when(session.getNode(rootPath)).thenReturn(rootNodeData);
        when(rootNodeData.hasNode(category)).thenReturn(true);
        when(session.getNode(rootPath + "/" + category)).thenReturn(subCategoryNode);
        when(subCategoryNode.hasNode(subCategory)).thenReturn(true);

        String result = createCategory(session, rootPath, category, subCategory);
        assertNotNull(result);
        verify(session).save();
    }

    @Test
    void doPostTestResourceResolverNotLive() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(request.getParameter("category")).thenReturn(null);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(false);
        when(session.isLive()).thenReturn(true);
        JsonArray jsonArray = new JsonArray();
        when(createContentFragmentService.storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn(jsonArray);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(resourceResolver, never()).close();
        verify(session).logout();
    }

    @Test
    void doPostTestSessionNotLive() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(request.getParameter("category")).thenReturn(null);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(false);
        JsonArray jsonArray = new JsonArray();
        when(createContentFragmentService.storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn(jsonArray);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(resourceResolver).close();
        verify(session, never()).logout();
    }

    @Test
    void doPostTestEmptyResponseArray() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(request.getParameter("category")).thenReturn(null);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        JsonArray emptyArray = new JsonArray();
        when(createContentFragmentService.storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn(emptyArray);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);

        verify(resourceResolver).close();
        verify(session).logout();
    }

    @Test
    void doPostTestNonEmptyResponseArray() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(request.getParameter("category")).thenReturn(null);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        JsonArray jsonArray = new JsonArray();
        JsonObject error = new JsonObject();
        error.addProperty("error", "test error");
        jsonArray.add(error);
        when(createContentFragmentService.storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn(jsonArray);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println(any(JsonObject.class));
        verify(resourceResolver).close();
        verify(session).logout();
    }

    @Test
    void doPostTestEmptyRootPath() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println("rootPath is empty");
    }

    @Test
    void doPostTestEmptyContentFragmentModel() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println("contentFragmentModel is empty");
    }

    @Test
    void doPostTestEmptyRequestVariations() throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        RequestParameter csvParam = mock(RequestParameter.class);
        when(csvParam.getFileName()).thenReturn("file.csv");
        when(csvParam.getInputStream()).thenReturn(inputStream);
        when(request.getRequestParameter("csv")).thenReturn(csvParam);
        when(request.getParameter(ROOT_PATH)).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter(PROPERTY_NAME)).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("");
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        verify(writer).println("requestVariations is empty");
    }

    @Test
    void testValidateValue_AllNullValues() {
        String result = validateValue(null, null, null, null);
        assertEquals("rootPath is empty", result);
    }
}
