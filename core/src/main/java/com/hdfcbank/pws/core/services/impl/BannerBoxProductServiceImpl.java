package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.*;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.BannerBoxProductService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Session;
import java.util.*;

import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = BannerBoxProductService.class, immediate = true)
public class BannerBoxProductServiceImpl implements BannerBoxProductService {
    @Reference
    ResourceHelper resourceHelper;

    public final Logger log = LoggerFactory.getLogger(this.getClass());
    @Override
    public List<Map<String, Object>> getContentFragmentData(String cfRootPath) {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        Map<String, Object> cfMap = new LinkedHashMap<>();
        List<Map<String, Object>> jsonObjectList = new LinkedList<>();
        if (Objects.isNull(cfRootPath)) {
            cfMap.put(HdfcPwsConstants.MESSAGE, null);
            jsonObjectList.add(cfMap);
            return jsonObjectList;
        }
        List<String> fetch = fetchAssetList(executeQuery(generateHeaderAssetQuery(cfRootPath), session));
        try {
            for (String s : fetch) {

                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                } else {
                    cfMap = getFragmentData(resource, new LinkedHashMap<>());
                    jsonObjectList.add(cfMap);
                }
            }
        }catch (RuntimeException e){
            log.error("Exception-->",e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }

        return jsonObjectList;
    }

    @Override
    public Map<String, Object> getProductListingCFData(String cfRootPath) {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Map<String, Object> cfMap = new LinkedHashMap<>();
        if (Objects.isNull(cfRootPath)) {
            cfMap.put(HdfcPwsConstants.MESSAGE, null);
            return cfMap;
        }
        Resource resource = resourceResolver.getResource(cfRootPath);
        if (Objects.isNull(resource)) {
            JsonObject responseObj = new JsonObject();
            responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
        } else {
            cfMap = getFragmentData(resource, new LinkedHashMap<>());

        }

        return cfMap;
    }

    public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map) {
        if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
            ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
            return getData(resource, contentFragment);
        } else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
            for (Resource child : resource.getChildren()) {
                if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
                    map.put(child.getName(), getData(child, contentFragment));
                } else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
                    map.put(child.getName(), getFragmentData(child, new HashMap<>()));
                }
            }
        }
        return map;
    }
    boolean modelDefaultValue= true;

    public Map<String, Object> getData(Resource resource, ContentFragment contentFragment) {
        Map<String, Object> dataMapping = new HashMap<>();
        List<Map<String, Object>> dataJson = new LinkedList<>();
        Iterator<ContentElement> elements = contentFragment.getElements();
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
                if(contentElement.getName().equalsIgnoreCase("defaultValue")) {
                    if (contentElement.getContent().equalsIgnoreCase("true") && modelDefaultValue) {
                        dataMapping.put(contentElement.getName(), contentElement.getContent());
                    } else {
                        dataMapping.put(contentElement.getName(), false);
                    }
                }else {
                dataMapping.put(contentElement.getName(), contentElement.getContent());
                }
            } else {
                if (contentElement.getContent().length() > 0) {
                    FragmentData contentElementValue = contentElement.getValue();
                    DataType elementValueDataType = contentElementValue.getDataType();
                    if (elementValueDataType.isMultiValue()) {
                        FragmentData elementValue = contentElement.getValue();
                        String[] value = (String[]) elementValue.getValue();
                        for (String s : value) {
                            ResourceResolver resourceResolver = resource.getResourceResolver();
                            Resource referenceResource = resourceResolver.getResource(s);
                            if (Objects.nonNull(referenceResource) && !s.isEmpty()) {
                                dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                                dataMapping.put(Literals.HeaderMenuService.INNER_DATA, dataJson);
                            }
                        }
                    } else {
                        Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
                        if (Objects.nonNull(referenceResource)) {
                            dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                            dataMapping.put(Literals.HeaderMenuService.INNER_DATA, dataJson);
                        }
                    }
                }
            }
        }

        return dataMapping;
    }

    @Override
    public JsonObject getCFData(String cfRootPath) {

        JsonObject categoryObject = new JsonObject();
        JsonObject responseObject = new JsonObject();
        if (Objects.isNull(cfRootPath)) {
            categoryObject.add(HdfcPwsConstants.MESSAGE + "rootPathisNull", null);
            return categoryObject;
        }

        JsonArray jsonArray = new JsonArray();
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        List<String> fetch = fetchAssetList(executeQuery(generateHeaderAssetQuery(cfRootPath), session));
        try {
            for (String s : fetch) {
                Resource resource = resourceResolver.getResource(s);
                jsonArray.add(getFragmentDataObject(resource, categoryObject));
            }
            responseObject.add("response", jsonArray);
        }catch (RuntimeException e){
            log.error("Exception -->",e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return responseObject;
    }

    @Override
    public JsonObject getBannerBoxCfProductListingData(String cfRootPath) {

        JsonObject categoryObject = new JsonObject();
        JsonObject responseObject = new JsonObject();
        if (Objects.isNull(cfRootPath)) {
            categoryObject.add(HdfcPwsConstants.MESSAGE + "rootPathisNull", null);
            return categoryObject;
        }
        JsonArray jsonArray = new JsonArray();
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Resource resource = resourceResolver.getResource(cfRootPath);
        jsonArray.add(getFragmentDataObject(resource, categoryObject));
        responseObject.add("response", jsonArray);
        return responseObject;
    }

    public JsonObject getFragmentDataObject(Resource resource, JsonObject jsonObject) {
        String resourceType = resource.getResourceType();
        if (resourceType.equals(DamConstants.NT_DAM_ASSET)) {
            ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
            return getContentFragmentData(resource, contentFragment);
        } else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
            for (Resource child : resource.getChildren()) {
                if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
                    jsonObject.add(child.getName(), getContentFragmentData(child, contentFragment));
                } else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
                    jsonObject.add(child.getName(), getFragmentDataObject(child, new JsonObject()));
                }
            }
            return jsonObject;
        } else {
            JsonObject responseObj = new JsonObject();
            responseObj.addProperty(HdfcPwsConstants.MESSAGE, "The provided path doesn't contain the content fragment please check");
            return responseObj;
        }
    }
    boolean defaultValue=true;
    public JsonObject getContentFragmentData(Resource resource, ContentFragment contentFragment) {
        Iterator<ContentElement> elements = contentFragment.getElements();
        JsonObject contentDataObject = new JsonObject();
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
                if(contentElement.getName().equalsIgnoreCase("defaultValue")){
                    if(contentElement.getContent().equalsIgnoreCase("true")&&defaultValue){
                        defaultValue=false;
                        contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
                    }else {
                        contentDataObject.addProperty(contentElement.getName(), false);
                    }
                }else {
                    contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
                }
            } else {
                if (contentElement.getContent().length() > 0) {
                    FragmentData contentElementValue = contentElement.getValue();
                    DataType elementValueDataType = contentElementValue.getDataType();
                    if (elementValueDataType.isMultiValue()) {
                        FragmentData elementValue = contentElement.getValue();
                        String[] value = (String[]) elementValue.getValue();
                        for (String s : value) {
                            ResourceResolver resourceResolver = resource.getResourceResolver();
                            Resource referenceResource = resourceResolver.getResource(s);
                            if (Objects.nonNull(referenceResource)) {
                                contentDataObject.add(referenceResource.getName(), getContentFragmentData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                            }
                        }
                    } else {
                        Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
                        if (Objects.nonNull(referenceResource)) {
                            contentDataObject.add(referenceResource.getName(), getContentFragmentData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                        }
                    }
                }
            }
        }
        return contentDataObject;
    }

}
