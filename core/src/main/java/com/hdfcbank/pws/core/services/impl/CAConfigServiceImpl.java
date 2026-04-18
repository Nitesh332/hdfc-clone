package com.hdfcbank.pws.core.services.impl;


import com.hdfcbank.pws.core.services.CAConfigService;
import com.hdfcbank.pws.core.utils.GlobalUtil;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ValueMap;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.*;

@Component(service = CAConfigService.class, immediate = true)
public class CAConfigServiceImpl implements CAConfigService {

    public final Logger log = LoggerFactory.getLogger(this.getClass());

    @Reference
    GlobalUtil globalUtil;


    @Override
    public List<Map<String, Object>> getProperties(ValueMap properties, Resource resource) {
        List<Map<String, Object>> listOfMap = new ArrayList<>();
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, Object> entry : properties.entrySet()) {
            try {
                String key = entry.getKey();
                String value = entry.getValue().toString();
                String modifiedValue = null;
                if (value.contains("%$$")){
                    modifiedValue = globalUtil.replaceWithGlobalVariable(resource, value);
                }
                if(!map.containsKey(key)){
                    map.put(key, Objects.isNull(modifiedValue)?value:modifiedValue);
                }
            } catch (RuntimeException e) {
                log.error("Properties Exception ::{}", e.getMessage());
            }
        }
        listOfMap.add(map);
        return listOfMap;
    }

    @Override
    public Resource getResource(Resource caResource) {
        Iterable<Resource> iterable = caResource.getChildren();
        Iterator<Resource> iterator = iterable.iterator();
        while (iterator.hasNext()) {
            try {
                Resource childResource = iterator.next();
                Iterable<Resource> iterable1 = childResource.getChildren();
                Iterator<Resource> iterator1 = iterable1.iterator();
                while (iterator1.hasNext()) {
                    Resource itemResource = iterator1.next();
                    if (Objects.nonNull(itemResource) && itemResource.hasChildren()) {
                        getChildrenResource(itemResource);
                    } else if (Objects.nonNull(itemResource)) {
                        for (Map.Entry<String, Object> entry : itemResource.getValueMap().entrySet()) {
                            String key = entry.getKey();
                            String value = entry.getValue().toString();
                            String modifiedValue = null;
                            if (value.contains("%$$")){
                                modifiedValue = globalUtil.replaceWithGlobalVariable(caResource, value);
                            }
                            if(itemResource.getValueMap().containsKey(key)) {
                                itemResource.getValueMap().put(key, Objects.isNull(modifiedValue)?value:modifiedValue);
                            }
                        }
                    }
                }
            } catch (RuntimeException e) {
                log.error("MultiField Properties Exception :: {}", e.getMessage());
            }
        }
        return caResource;
    }

    public void getChildrenResource(Resource itemResource) {
        Iterable<Resource> iterable = itemResource.getChildren();
        Iterator<Resource> iterator = iterable.iterator();
        while (iterator.hasNext()) {
            try {
                Resource resource = iterator.next();
                if (Objects.nonNull(resource)) {
                    if (resource.hasChildren()) {
                        getChildrenResource(resource);
                    } else {
                        for (Map.Entry<String, Object> entry : resource.getValueMap().entrySet()) {
                            String key = entry.getKey();
                            String value = entry.getValue().toString();
                            String modifiedValue = null;
                            if (value.contains("%$$")){
                                modifiedValue = globalUtil.replaceWithGlobalVariable(itemResource, value);
                            }
                            if(!resource.getValueMap().containsKey(key)){
                                resource.getValueMap().put(key, Objects.isNull(modifiedValue)?value:modifiedValue);
                            }
                        }
                    }
                }
            } catch (RuntimeException e) {
                log.error("Nested MultiField Properties Exception :: {}", e.getMessage());
            }
        }
    }

    @Override
    public List<Map<String, Object>> getPageProperties(ValueMap pageProperties, Resource resource) {
        List<Map<String, Object>> listOfMap = new ArrayList<>();
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, Object> entry : pageProperties.entrySet()) {
            try {
                String key = entry.getKey();
                String value = entry.getValue().toString();
                String modifiedValue = null;
                if (value.contains("%$$")){
                    modifiedValue = globalUtil.replaceWithGlobalVariable(resource, value);
                }
                if(!map.containsKey(key)){
                    map.put(key, Objects.isNull(modifiedValue)?value:modifiedValue);
                }
            } catch (RuntimeException e) {
                log.error("Page Properties Exception :: {}", e.getMessage());
            }
        }
        listOfMap.add(map);
        return listOfMap;
    }

    @Override
    public List<Map<String, Object>> getCurrentStyle(ValueMap currentStyle, Resource resource) {
        List<Map<String, Object>> listOfMap = new ArrayList<>();
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, Object> entry : currentStyle.entrySet()) {
            try {
                String key = entry.getKey();
                String value = entry.getValue().toString();
                String modifiedValue = null;
                if (value.contains("%$$")){
                    modifiedValue = globalUtil.replaceWithGlobalVariable(resource, value);
                }
                if(!map.containsKey(key)){
                    map.put(key, Objects.isNull(modifiedValue)?value:modifiedValue);
                }
            } catch (RuntimeException e) {
                log.error("CurrentStyle Properties Exception :: {}", e.getMessage());
            }
        }
        listOfMap.add(map);
        return listOfMap;
    }

    @Override
    public List<Map<String, Object>> getInheritedPageProperties(ValueMap inheritedPageProperties, Resource resource) {
        List<Map<String, Object>> listOfMap = new ArrayList<>();
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, Object> entry : inheritedPageProperties.entrySet()) {
            try {
                String key = entry.getKey();
                String value = entry.getValue().toString();
                String modifiedValue = null;
                if (value.contains("%$$")){
                    modifiedValue = globalUtil.replaceWithGlobalVariable(resource, value);
                }
                if(!map.containsKey(key)){
                    map.put(key, Objects.isNull(modifiedValue)?value:modifiedValue);
                }
            } catch (RuntimeException e) {
                log.error("Inherited Page Properties Exception :: {}", e.getMessage());
            }
        }
        listOfMap.add(map);
        return listOfMap;
    }


}
