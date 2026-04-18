package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.services.CAConfigService;
import com.hdfcbank.pws.core.models.CAConfigModel;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.Self;

import javax.annotation.PostConstruct;
import java.util.List;
import java.util.Map;

@Model(adaptables = {Resource.class, SlingHttpServletRequest.class, ResourceResolver.class}, adapters = CAConfigModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CAConfigModelImpl implements CAConfigModel {

    @Self
    SlingHttpServletRequest request;

    @Self
    Resource resource;

    @OSGiService
    CAConfigService caPropertiesService;

    @ScriptVariable
    ValueMap properties;

    @ScriptVariable
    ValueMap pageProperties;

    @ScriptVariable
    ValueMap currentStyle;

    @ScriptVariable
    ValueMap inheritedPageProperties;

    private Resource caResource = null;

    @Override
    public List<Map<String, Object>> getCAProperties() {
        return caPropertiesService.getProperties(properties, resource);
    }

    @Override
    public List<Map<String, Object>> getCAPageProperties() {
        return caPropertiesService.getPageProperties(pageProperties, resource);
    }

    @Override
    public Resource getCAResource() {
        this.caResource = this.resource;
        return caPropertiesService.getResource(caResource);      
    }

    @Override
    public List<Map<String, Object>> getCACurrentStyle() {
        return caPropertiesService.getCurrentStyle(currentStyle, resource);
    }

    @Override
    public List<Map<String, Object>> getCAInheritedPageProperties() {
        return caPropertiesService.getInheritedPageProperties(inheritedPageProperties, resource);
    }


    @PostConstruct
    public void init() {
        this.resource = request.getResource();
    }
}
