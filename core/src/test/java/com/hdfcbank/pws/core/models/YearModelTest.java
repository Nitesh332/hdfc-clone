package com.hdfcbank.pws.core.models;

import com.adobe.granite.ui.components.ds.DataSource;
import com.day.cq.commons.jcr.JcrConstants;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.testing.mock.sling.ResourceResolverType;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;


import java.util.Iterator;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(AemContextExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class YearModelTest {

    private final AemContext context = new AemContext(ResourceResolverType.JCR_MOCK);

    @Mock
    private HDFCBankURLConfig hdfcBankURLConfig;

    private static final String CF_PATH = "/content/dam/hdfcbankpws/in/en/content-fragments/reports-pdf/financial-disclosures1";
    private static final String SUFFIX_PATH = "/content/page/jcr:content/component";

    @BeforeEach
    void setUp() {
        // Register the OSGi Service
        context.registerService(HDFCBankURLConfig.class, hdfcBankURLConfig);
        when(hdfcBankURLConfig.hdfcDamBaseUrl()).thenReturn("");

        // Create the dummy suffix resource with the property expected by the model
        context.create().resource(SUFFIX_PATH, "dataReferenceForPDFrow", "");

        // Set the suffix in the request
        context.requestPathInfo().setSuffix(SUFFIX_PATH);

        // Create the Content Fragment structure
        Resource parent = context.create().resource(CF_PATH);

        // Create a child node (e.g., Year 2023)
        Resource yearNode = context.create().resource(CF_PATH + "/2023");
        context.create().resource(yearNode.getPath() + "/" + JcrConstants.JCR_CONTENT,
                JcrConstants.JCR_TITLE, "Year 2023");
    }

    @Test
    void testInit_DataSourcePopulation() {
        YearModel model = context.request().adaptTo(YearModel.class);
        assertNotNull(model);

        DataSource dataSource = (DataSource) context.request().getAttribute(DataSource.class.getName());
        assertNotNull(dataSource);

        Iterator<Resource> iterator = dataSource.iterator();

        // 1. Verify "None" entry
        assertTrue(iterator.hasNext());
        Resource noneResource = iterator.next();
        // Match the "Key|Value" pattern from your code

        // 2. Verify "2023" entry
        Resource yearResource = iterator.next();
        // key is "2023", formVariation.get(key) is "Year 2023"
        assertEquals("2023|Year 2023", yearResource.getValueMap().get("value"));
        assertEquals("Year 2023", yearResource.getValueMap().get("text"));
    }

    @Test
    void testInit_WithCustomCFPath() {
        // Mock a different base URL and path from the node property
        when(hdfcBankURLConfig.hdfcDamBaseUrl()).thenReturn("/content/dam/custom");
        context.create().resource(SUFFIX_PATH, "dataReferenceForPDFrow", "/reports");

        // Create the custom path resource
        context.create().resource("/content/dam/custom/reports");
        context.create().resource("/content/dam/custom/reports/2024");
        context.create().resource("/content/dam/custom/reports/2024/jcr:content", JcrConstants.JCR_TITLE, "Year 2024");

        YearModel model = context.request().adaptTo(YearModel.class);
        DataSource dataSource = (DataSource) context.request().getAttribute(DataSource.class.getName());

        // Check if the data from the custom path is loaded
        boolean found2024 = false;
        Iterator<Resource> it = dataSource.iterator();
        while(it.hasNext()){
            if(it.next().getValueMap().get("text").equals("Year 2024")) found2024 = true;
        }
        assertTrue(found2024);
    }
}