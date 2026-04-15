package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.UploadCSVService;
import com.opencsv.CSVReader;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.request.RequestParameter;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.servlet.ServletException;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;
import java.util.Collections;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;
@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class UploadCSVServletTest {
    @Mock
    UploadCSVService uploadCSVService;

    @Mock
    SlingHttpServletRequest request;

    @Mock
    SlingHttpServletResponse response;
    @Mock
    InputStream inputStream;

    @InjectMocks
    UploadCSVServlet servlet;
    @BeforeEach
     void setUp() {
        MockitoAnnotations.initMocks(this);
    }
    @Test
     void testDoPost() throws IOException, ServletException {
        // Mock request parameters
        when(request.getRequestParameter("csv")).thenReturn(mock(RequestParameter.class)); // Mock the RequestParameter
        when(request.getRequestParameter("csv").getInputStream()).thenReturn(inputStream);
        when(request.getParameter("rootPath")).thenReturn("/some/root/path");
        when(request.getParameter("csvName")).thenReturn("Test CSV");

        // Mock CSV reader
        ByteArrayInputStream csvData = new ByteArrayInputStream("csv,data".getBytes());
        when(request.getRequestParameter("csv").getInputStream()).thenReturn(csvData);

        // Mock service response
        when(uploadCSVService.uploadCsvRecord(anyString(), anyString())).thenReturn(Collections.singletonMap("test_csv", "/new/root/path"));
        when(uploadCSVService.uploadDataInNode(any(CSVReader.class), anyString(), anyString())).thenReturn("Upload successful");

        // Mock response writer
        PrintWriter writer = mock(PrintWriter.class);
        when(response.getWriter()).thenReturn(writer);

        // Perform POST request
        servlet.doPost(request, response);

        // Verify response writer output
        verify(writer).println("Upload successful");
    }
    @Test
     void testDoGet() throws Exception {
        JsonObject jsonObject=new JsonObject();
        // Mock UploadCSVService behavior
        when(uploadCSVService.getNodeProperties()).thenReturn(jsonObject);

        // Mock response behavior
        PrintWriter writer = mock(PrintWriter.class);
        when(response.getWriter()).thenReturn(writer);

        // Call doGet method
        servlet.doGet(request, response);

        // Verify UploadCSVService and response behavior
        verify(writer).println(jsonObject);
    }

}
