package com.hdfcbank.pws.core.models;

import com.hdfcbank.pws.core.config.CanonicalUrlConfig;
import com.hdfcbank.pws.core.models.CanonicalUrlModel;
import com.hdfcbank.pws.core.models.impl.CanonicalUrlModelImpl;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(AemContextExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class CanonicalUrlModelImplTest {

    private final AemContext context = new AemContext();

    @Mock
    private CanonicalUrlConfig canonicalUrlConfig;

    private Resource resource;

    @BeforeEach
    void setUp() {
        // Mocking the OSGi service behaviors
        when(canonicalUrlConfig.getCanonicalUrl()).thenReturn("https://www.hdfcbank.com/personal");
        when(canonicalUrlConfig.getDomain()).thenReturn("www.hdfcbank.com");

        // Register the mocked OSGi service into the context
        context.registerService(CanonicalUrlConfig.class, canonicalUrlConfig);

        // Create a dummy resource to adapt from
        resource = context.create().resource("/content/hdfcbank/en/test-page");

        // Tell AEM Mock where to look for models
        context.addModelsForPackage("com.hdfcbank.pws.core.models.impl");
    }

    @Test
    void testInit_WithServiceValues() {
        // Adapt the resource to the Interface
        CanonicalUrlModel model = resource.adaptTo(CanonicalUrlModel.class);

        assertNotNull(model);
        assertEquals("https://www.hdfcbank.com/personal", model.getCanonicalUrl());

        // Since getDomain is in the Impl but might not be in the Interface:
        if (model instanceof CanonicalUrlModelImpl) {
            assertEquals("www.hdfcbank.com", ((CanonicalUrlModelImpl) model).getDomain());
        }
    }

    @Test
    void testInit_WithNullService() {
        // Creating a new context without the service registered to test the null check
        AemContext emptyContext = new AemContext();
        Resource emptyResource = emptyContext.create().resource("/content/test");

        CanonicalUrlModel model = emptyResource.adaptTo(CanonicalUrlModelImpl.class);

        assertNotNull(model);
    }

    @Test
    void testSetters() {
        CanonicalUrlModelImpl model = new CanonicalUrlModelImpl();
        model.setCanonicalUrl("custom-url");
        model.setDomain("custom-domain");

        assertEquals("custom-url", model.getCanonicalUrl());
        assertEquals("custom-domain", model.getDomain());
    }
}