package com.hdfcbank.pws.core.service.impl;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;


import javax.jcr.Node;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.mail.*;
import javax.mail.internet.*;

import com.day.cq.mcm.emailprovider.EmailService;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCMailConfig;
import com.hdfcbank.pws.core.services.HdfcEmailService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.HdfcEmailServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.*;
@ExtendWith({AemContextExtension.class, MockitoExtension.class})
class HdfcEmailServiceImplTest {
    @Mock
    HDFCMailConfig hdfcMailConfig;
    @Mock
    Resource resource;
    @Mock
    Property property;
    @Mock
    Node node;

    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resourceResolver;

    @InjectMocks
    HdfcEmailServiceImpl hdfcEmailService;

    @BeforeEach
    void setUp() throws NoSuchProviderException {
        MockitoAnnotations.initMocks(this);
    }

    @Test
    void testGetTemplateString_ExceptionHandling() throws RepositoryException {
        // Given
        String handlerName = "someHandler";

        // When
        String result = hdfcEmailService.getTemplateString(handlerName);

        // Then
        assertEquals("", result, "The template string should be empty in case of an exception.");

    }
    @Test
    void testGetTemplateString_NoTemplate() throws RepositoryException {
        when(hdfcMailConfig.getEmailTemplatesPath()).thenReturn("/test/testdata/");
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.hasProperty("emailtemplate")).thenReturn(true);
        when(node.getProperty( "emailtemplate")).thenReturn(property);
        JsonObject jsonObject=new JsonObject();
        jsonObject.addProperty("TESTEMAIL","test");
        when(property.getString()).thenReturn("<html><body><p>Test {{TESTEMAIL}}</p></body></html>");
        String result = hdfcEmailService.getFinalMessage(jsonObject);
        assertEquals("<html><body><p>Test \"test\"</p></body></html>",result);
    }
}