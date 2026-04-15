package com.hdfcbank.pws.core.models;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import java.util.List;
import java.util.Map;

import static junitx.framework.Assert.assertEquals;

@ExtendWith(AemContextExtension.class)
class BreadcrumbV2Test {
    private final AemContext aemContext = new AemContext();
    BreadcrumbV2 breadcrumbV2;
    @BeforeEach
    void setUp() throws NullPointerException{
        aemContext.addModelsForClasses(BreadcrumbV2.class);
        aemContext.load().json(HdfcPwsConstants.JSON_FILE_PATH+"breadcrumbV2.json", HdfcPwsConstants.CONTENT_PATH);
        Resource resource = aemContext.resourceResolver().getResource(HdfcPwsConstants.CONTENT_PATH+"/test");
        breadcrumbV2 = resource.adaptTo(BreadcrumbV2.class);
    }
    @Test
    void  getMulti() {
        List<Map<String, String>> FaqMap = breadcrumbV2.getBreadCrumbV2Link();
        assertEquals("Question", FaqMap.get(0).get("breadcrumbV2Link"));
        assertEquals("Answer", FaqMap.get(0).get("breadcrumbV2Level"));
    }

}
