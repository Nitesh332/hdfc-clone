package com.hdfcbank.pws.core.services;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ValueMap;

import java.util.List;
import java.util.Map;

public interface CAConfigService {

    List<Map<String, Object>> getProperties(ValueMap properties, Resource resource);

    Resource getResource(Resource caResource);

    List<Map<String, Object>> getPageProperties(ValueMap pageProperties, Resource resource);

    List<Map<String, Object>> getCurrentStyle(ValueMap currentStyle, Resource resource);

    List<Map<String, Object>> getInheritedPageProperties(ValueMap inheritedPageProperties, Resource resource);

}