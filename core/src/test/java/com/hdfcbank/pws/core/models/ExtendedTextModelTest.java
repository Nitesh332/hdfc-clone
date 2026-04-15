package com.hdfcbank.pws.core.models;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import io.wcm.testing.mock.aem.junit5.AemContext;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.List;
import java.util.Map;

import static junitx.framework.Assert.assertEquals;
@ExtendWith({ AemContextExtension.class, MockitoExtension.class })
class ExtendedTextModelTest {
    private final AemContext aemContext = new AemContext();

    ExtendedTextModel extendedTextModel;

    @BeforeEach
    void setUp()  {
        aemContext.addModelsForClasses(ExtendedTextModel.class);
        aemContext.load().json(HdfcPwsConstants.JSON_FILE_PATH+"ExtendedText.json", HdfcPwsConstants.CONTENT_PATH);
        Resource resource = aemContext.resourceResolver().getResource(HdfcPwsConstants.CONTENT_PATH+"/test");
        extendedTextModel = resource.adaptTo(ExtendedTextModel.class);
    }
    @Test
    void getRelAttrTest(){
        String expected="green";
        String actual=extendedTextModel.getAosAnchor();
        assertEquals(expected,actual);
    }
    @Test
    void getTextcolorTest(){
        String expected="true";
        String actual=extendedTextModel.getTextcolor();
        assertEquals(expected,actual);
    }
    @Test
    void getBgcolorTest(){
        String expected="false";
        String actual=extendedTextModel.getBgcolor();
        assertEquals(expected,actual);
    }

    @Test
    void getAosEffectTest(){
        String expected="test";
        String actual=extendedTextModel.getAosEffect();
        assertEquals(expected,actual);
    }
    @Test
    void getAosDurationTest(){
        String expected="test1";
        String actual=extendedTextModel.getAosDuration();
        assertEquals(expected,actual);
    }
    @Test
    void getAosOffsetTest(){
        String expected="red";
        String actual=extendedTextModel.getAosOffset();
        assertEquals(expected,actual);
    }
    @Test
    void getAosDelayTest(){
        String expected="black";
        String actual=extendedTextModel.getAosDelay();
        assertEquals(expected,actual);
    }
    @Test
    void getAosAnchorPlacementTest(){
        String expected="white";
        String actual=extendedTextModel.getAosAnchorPlacement();
        assertEquals(expected,actual);
    }
    @Test
    void getDisplayPropTest(){
        String expected="blue";
        String actual=extendedTextModel.getDisplayProp();
        assertEquals(expected,actual);
    }
    @Test
    void getAosDelayStepTest(){
        String expected="data1";
        String actual=extendedTextModel.getAosDelayStep();
        assertEquals(expected,actual);
    }
    @Test
    void getAosDurationStepTest(){
        String expected="iphone";
        String actual=extendedTextModel.getAosDurationStep();
        assertEquals(expected,actual);
    }
    @Test
    void  getMulti() {
        List<Map<String, String>> FaqMap = extendedTextModel.getChildAosElementName();
        assertEquals("Question", FaqMap.get(0).get("aosChildElementName"));
    }

}
