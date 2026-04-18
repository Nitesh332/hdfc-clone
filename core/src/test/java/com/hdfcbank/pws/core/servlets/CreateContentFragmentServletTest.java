package com.hdfcbank.pws.core.servlets;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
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
    void doPostTest(AemContext context) throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        when(request.getParameter("rootPath")).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter("propertyName")).thenReturn("property");
        when(request.getParameter("requestVariations")).thenReturn("true");

        // Mocking behavior for request
        when(request.getRequestParameter("csv")).thenReturn(mock(RequestParameter.class)); // Mock the RequestParameter
        when(request.getRequestParameter("csv").getInputStream()).thenReturn(inputStream);
        when(request.getParameter("category")).thenReturn("data");
        when(request.getParameter("subCategory")).thenReturn("data1");
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(createContentFragmentService.storeCSVDataContentFragment(any(), anyString(), anyString(), anyString(), anyBoolean())).thenReturn("Response from service");
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        assertEquals(response.getWriter(), writer);
    }

    @Test
    void doPostTestEmptyValue(AemContext context) throws IOException {
        PrintWriter writer = mock(PrintWriter.class);
        when(request.getParameter("rootPath")).thenReturn("/path/to/root");
        when(request.getParameter("contentFragmentModel")).thenReturn("/path/to/model");
        when(request.getParameter("propertyName")).thenReturn("");
        when(request.getParameter("requestVariations")).thenReturn("true");
        // Mocking behavior for request
        when(request.getRequestParameter("csv")).thenReturn(mock(RequestParameter.class)); // Mock the RequestParameter
        when(request.getRequestParameter("csv").getInputStream()).thenReturn(inputStream);
        when(response.getWriter()).thenReturn(writer);

        createContentFragmentServlet.doPost(request, response);
        assertEquals(response.getWriter(), writer);
    }

    @Test
    void testValidateValue_EmptyRootPath() {
        String result = validateValue("", "modelPath", "propertyName", "true");
        assertEquals("rootPath is empty", result);
    }

    @Test
    void testValidateValue_EmptyModelContentFragmentPath() {
        String result = validateValue("rootPath", "", "propertyName", "true");
        assertEquals("contentFragmentModel is empty", result);
    }

    @Test
    void testValidateValue_EmptyPropertyName() {
        String result = validateValue("rootPath", "modelPath", "", "true");
        assertEquals("propertyName is empty", result);
    }

    @Test
    void testValidateValue_EmptyRequestVariationsStr() {
        String result = validateValue("rootPath", "modelPath", "propertyName", "");
        assertEquals("requestVariations is empty", result);
    }

    @Test
    void testValidateValue_InvalidBoolean() {
        String result = validateValue("rootPath", "modelPath", "propertyName", "invalid");
        assertEquals("Invalid value for requestVariations", result);
    }

    @Test
    void testValidateValue_Valid() {
        String result = validateValue("rootPath", "modelPath", "propertyName", "true");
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
}
