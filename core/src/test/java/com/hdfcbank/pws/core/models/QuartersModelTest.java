package com.hdfcbank.pws.core.models;

import com.adobe.granite.ui.components.ds.DataSource;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.testing.mock.sling.ResourceResolverType;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.Iterator;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(AemContextExtension.class)
class QuartersModelTest {

    private final AemContext context = new AemContext(ResourceResolverType.JCR_MOCK);

    private static final String DEFAULT_PATH = "/content/dam/hdfcbankpws/in/en/content-fragments/reports-pdf/press-releases";
    private static final String COMPONENT_PATH = "/content/page/jcr:content/quarters-comp";

    @BeforeEach
    void setUp() {
        // Create default path and some child nodes
        context.create().resource(DEFAULT_PATH);
        context.create().resource(DEFAULT_PATH + "/q1");
        context.create().resource(DEFAULT_PATH + "/q2");

        // Setup component with properties for the suffix redirection
        // Note: The model expects 'yearList' and 'dataReferenceForPDFrow'
        context.create().resource(COMPONENT_PATH,
                "yearList", "2024",
                "dataReferenceForPDFrow", "/content/dam/hdfc/reports");

        // Set the suffix in the request
        context.requestPathInfo().setSuffix(COMPONENT_PATH);
    }

    @Test
    void testInit_WithDynamicPath() {
        // Based on the code: cfPath = nodeValaue + "/" + yearList
        // Path will be: /content/dam/hdfc/reports/2024
        String dynamicPath = "/content/dam/hdfc/reports/2024";
        context.create().resource(dynamicPath);
        context.create().resource(dynamicPath + "/Q1-Jan-Mar");
        context.create().resource(dynamicPath + "/Q2-Apr-Jun");

        QuartersModel model = context.request().adaptTo(QuartersModel.class);
        assertNotNull(model);

        DataSource ds = (DataSource) context.request().getAttribute(DataSource.class.getName());
        assertNotNull(ds);

        Iterator<Resource> it = ds.iterator();
        boolean foundQ1 = false;

        while(it.hasNext()) {
            Resource r = it.next();
            if ("Q1-Jan-Mar".equals(r.getValueMap().get("text"))) {
                foundQ1 = true;
                // Note: The code uses: formVariation.get(formVariation.get(key))
                // For Q1, this returns "Q1-Jan-Mar"
                assertEquals("Q1-Jan-Mar", r.getValueMap().get("value"));
            }
        }
        assertTrue(foundQ1, "Dynamic path child Q1 should be found");
    }

    @Test
    void testInit_DefaultPathFallback() {
        // Set suffix to a resource that doesn't have the required properties
        context.create().resource("/content/empty-node");
        context.requestPathInfo().setSuffix("/content/empty-node");

        QuartersModel model = context.request().adaptTo(QuartersModel.class);
        DataSource ds = (DataSource) context.request().getAttribute(DataSource.class.getName());

        assertNotNull(ds);
        Iterator<Resource> it = ds.iterator();

        boolean foundDefaultQ1 = false;
        while(it.hasNext()) {
            if ("q1".equals(it.next().getValueMap().get("text"))) foundDefaultQ1 = true;
        }
        assertTrue(foundDefaultQ1, "Should fall back to default path when properties are missing");

    }
}
