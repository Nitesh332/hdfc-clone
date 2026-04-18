package com.hdfcbank.pws.core.service.impl;

import com.hdfcbank.pws.core.services.impl.ResourceHelperImpl;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;

import org.apache.sling.api.resource.ResourceResolverFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.ArgumentMatchers.anyMap;
import static org.mockito.Mockito.*;

/**
 * test class for ResourceHelperImplTest
 */
class ResourceHelperImplTest {

    /**
     * mock for ResourceResolverFactory
     */
    @Mock
    ResourceResolverFactory resResolverFactory;

    ResourceHelperImpl resourceHelper = new ResourceHelperImpl();

    @BeforeEach
    void setUp() {
        MockitoAnnotations.initMocks(this);
        resourceHelper.resResolverFactory = resResolverFactory;
    }

    /**
     * test method for getResourceResolver
     */
    @Test
    void getResourceResolver() throws Exception {
        ResourceResolver resourceResolver = mock(ResourceResolver.class);
        when(resResolverFactory.getServiceResourceResolver(anyMap())).thenReturn(resourceResolver);
        ResourceResolver result = resourceHelper.getResourceResolver();
        assertEquals(resourceResolver, result);
    }

    /**
     * test method for getResourceResolvercatch
     */
    @Test
    void getResourceResolvercatch() throws Exception {
        when(resResolverFactory.getServiceResourceResolver(anyMap())).thenThrow(LoginException.class);
        ResourceResolver result = resourceHelper.getResourceResolver();
        assertNull(result);
    }
}