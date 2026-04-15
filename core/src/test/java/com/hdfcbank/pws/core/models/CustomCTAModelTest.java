package com.hdfcbank.pws.core.models;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import static junit.framework.Assert.assertTrue;
import static junitx.framework.Assert.assertEquals;
import static junitx.framework.Assert.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@ExtendWith(AemContextExtension.class)
 class CustomCTAModelTest {
    private final AemContext aemContext = new AemContext();
    CustomCTAModel customCTAModel;

    @BeforeEach
    void setUp() throws RuntimeException {
        aemContext.addModelsForClasses(CustomCTAModel.class);
        aemContext.load().json(HdfcPwsConstants.JSON_FILE_PATH+"customcta.json", HdfcPwsConstants.CONTENT_PATH);
        Resource resource = aemContext.resourceResolver().getResource(HdfcPwsConstants.CONTENT_PATH+"/test");
        customCTAModel = resource.adaptTo(CustomCTAModel.class);
    }
    @Test
    void getRelAttrTest(){
        Boolean actual=customCTAModel.getRelAttr();
        assertNotNull(actual);
        assertTrue(actual);
    }
    @Test
    void getCheckForCode(){
        Boolean actual =customCTAModel.getCheckForCode();
        assertNotNull(actual);
        assertFalse(actual);
    }
    @Test
    void getUnicode(){
        String expected="test";
        String actual =customCTAModel.getUnicode();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getIconimg(){
        String expected="test1";
        String actual =customCTAModel.getIconimg();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getHoverBackgroundColor(){
        String expected="red";
        String actual =customCTAModel.getHoverBackgroundColor();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getBackgroundColor(){
        String expected="black";
        String actual =customCTAModel.getBackgroundColor();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getTextColor(){
        String expected="green";
        String actual =customCTAModel.getTextColor();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getBorderColor(){
        String expected="white";
        String actual =customCTAModel.getBorderColor();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getHoverTextColor(){
        String expected="blue";
        String actual =customCTAModel.getHoverTextColor();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }

    @Test
    void getImgAlt(){
        String expected="data1";
        String actual =customCTAModel.getImgAlt();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getAosEffect(){
        String expected="iphone";
        String actual =customCTAModel.getAosEffect();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getAosDuration(){
        String expected="data";
        String actual =customCTAModel.getAosDuration();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getAosOffset(){
        String expected="get";
        String actual =customCTAModel.getAosOffset();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getAosDelay(){
        String expected="white";
        String actual =customCTAModel.getAosDelay();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getAosAnchor(){
        String expected="data2";
        String actual =customCTAModel.getAosAnchor();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }

    @Test
    void getAosAnchorPlacement(){
        String expected="data3";
        String actual =customCTAModel.getAosAnchorPlacement();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
    @Test
    void getClassname(){
        String expected="data4";
        String actual =customCTAModel.getClassname();
        assertNotNull(actual);
        assertEquals(expected,actual);
    }
}
