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
import static org.junit.jupiter.api.Assertions.assertNotNull;

@ExtendWith({ AemContextExtension.class})
class TestImplTest {

    private final AemContext aemContext = new AemContext();

    TestModel testModel;

    @BeforeEach
    void setUp() throws RuntimeException {
        aemContext.addModelsForClasses(TestModel.class);
        aemContext.load().json(HdfcPwsConstants.JSON_FILE_PATH+"test.json", HdfcPwsConstants.CONTENT_PATH);
        Resource resource = aemContext.resourceResolver().getResource(HdfcPwsConstants.CONTENT_PATH+"/test");
        testModel = resource.adaptTo(TestModel.class);
    }
    @Test
    void  initWhenEnableCtaIsFalse() {
        String expected="test1";
        String actual=testModel.text();
        assertNotNull(actual);
        assertEquals(expected, actual);
    }

    @Test
    void  getMulti() {
        List<Map<String, String>> FaqMap = testModel.getValue();
        assertEquals("Question", FaqMap.get(0).get("breakpoint"));
        assertEquals("Answer", FaqMap.get(0).get("imageURL"));
    }

}
