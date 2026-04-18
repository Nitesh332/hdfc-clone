package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.TestModel;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.util.*;

@Model(adaptables = {
        Resource.class }, adapters = TestModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class    TestModelImpl implements TestModel {

    @Self
    private Resource componentResource;
    @ValueMapValue
    private  String text;

    @Override
    public List<Map<String, String>> getValue() {
        List<Map<String, String>> faqMap = new ArrayList<>();
        Resource resource = componentResource.getChild("sourceImageField");
        if (resource != null) {
            for (Resource resourceDetails : resource.getChildren()) {
                Map<String, String> faMap = new HashMap<>();
                faMap.put("breakpoint", resourceDetails.getValueMap().get("breakpoint", String.class));
                faMap.put("imageURL", resourceDetails.getValueMap().get("imageURL", String.class));
                faqMap.add(faMap);
            }
            return faqMap;
        }
        return faqMap;
    }
    @Override
    public String text() {
        return text;
    }


}