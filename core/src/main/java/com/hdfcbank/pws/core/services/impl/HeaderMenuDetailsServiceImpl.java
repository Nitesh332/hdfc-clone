package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.*;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HeaderMenuConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.HeaderMenuDetailsService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = HeaderMenuDetailsService.class, immediate = true)
public class HeaderMenuDetailsServiceImpl implements HeaderMenuDetailsService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;

    private String pagePath = "";

    @Reference
    HeaderMenuConfig headerMenuConfig;

    @Override
    public Map<String,Object> getContentFragmentData(String cfRootPath, String cashPage) {
        Map<String, Object> cfMap = new LinkedHashMap<>();
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);

        if (Objects.isNull(cfRootPath)) {
            cfMap.put(HdfcPwsConstants.MESSAGE, null);
        }
        List<String> fetch = fetchAssetList(executeQuery(generateHeaderAssetQuery(cfRootPath), session));
        for (String s : fetch) {
            List<Map<String, Object>> jsonObjectList = new LinkedList<>();
            Resource resource = resourceResolver.getResource(s);
            if (Objects.isNull(resource)) {
                JsonObject responseObj = new JsonObject();
                responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
            } else {
                Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>());
                if (stringObjectMap.containsKey("text")) {
                    String text = stringObjectMap.get("text").toString();
                    jsonObjectList.add(stringObjectMap);
                    cfMap.put(text, jsonObjectList);
                }
            }
        }
        if (session != null) {
            session.logout();
        }
        return cfMap;
    }

    @Override
    public Map<String, Object> getHeaderCFData(String rootPath, String path) {
        Map<String, Object> stringObjectMap = new LinkedHashMap<>();
        Session session = null;
        pagePath = path;
        ResourceResolver resourceResolver = null;

        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (session.itemExists(rootPath)) {
                Resource resource = resourceResolver.getResource(rootPath);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                } else {
                    stringObjectMap = getFragmentData(resource, new HashMap<>());
                }
            }

        } catch (RuntimeException | RepositoryException e) {
            log.error("Offers Teaser or tab Model Exception: {}", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        getHeaderCFData1(stringObjectMap);
        return stringObjectMap;
    }

    @Override
    public Map<String, Object> getFooterCFData(String rootPath, String path) {
        Map<String, Object> stringObjectMap = new LinkedHashMap<>();

            Session session = null;
            pagePath = path;
            ResourceResolver resourceResolver = null;

            try {
                resourceResolver = resourceHelper.getResourceResolver();
                session = resourceResolver.adaptTo(Session.class);
                if (session.itemExists(rootPath)) {
                    Resource resource = resourceResolver.getResource(rootPath);
                    if (Objects.isNull(resource)) {
                        JsonObject responseObj = new JsonObject();
                        responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
                    } else {
                        stringObjectMap = getFragmentData(resource, new HashMap<>());
                    }
                }

            } catch (RuntimeException | RepositoryException e) {
                log.error("Offers Teaser or tab Model Exception: {}", e.getMessage());
            } finally {
                if (resourceResolver != null && resourceResolver.isLive()) {
                    resourceResolver.close();
                }
                if (session != null && session.isLive()) {
                    session.logout();
                }
            }
        return stringObjectMap;
    }

    @Override
    public Map<String, Object> getAdaptedFragment(Resource resource, Map<String, Object> stringObjectMap) {
        Iterable<Resource> children = resource.getChildren();
        for (Resource child : children) {
            if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
                stringObjectMap.put(contentFragment.getName(), contentFragment);
            } else if (child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || child.getResourceType().equals(JcrConstants.NT_FOLDER)) {
                Map<String, Object> adaptedFragment = getAdaptedFragment(child, new HashMap<>());
                if (adaptedFragment.size() > 0) stringObjectMap.put(child.getName(), adaptedFragment);
            }
        }
        return stringObjectMap;
    }

    @Override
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

    public Map<String, Object> getData(Resource resource, ContentFragment contentFragment) {
        Map<String, Object> dataMapping = new HashMap<>();
        List<Map<String, Object>> dataJson = new LinkedList<>();
        List<Map<String, Object>> panelDataJson = new LinkedList<>();
        Iterator<ContentElement> elements = contentFragment.getElements();
        boolean panel = false;
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            FragmentTemplate fragmentTemplate = contentFragment.getTemplate();
            ElementTemplate forElement = fragmentTemplate.getForElement(contentElement);
            DataType dataType = forElement.getDataType();
            if (contentElement.getName().contains("panel")) {
                panel = true;
            }
            String elementType = dataType.getTypeString();
            if (!elementType.equals(HdfcPwsConstants.CONTENT_FRAGMENT)) {
                if (contentElement.getName().equals(Literals.HeaderMenuService.CATEGORY_PATH) && pagePath.startsWith(contentElement.getContent())) {
                    dataMapping.put(Literals.ACTIVATED, Literals.TRUE);
                } else if (contentElement.getName().equals(Literals.HeaderMenuService.CATEGORY_PATH)) {
                    dataMapping.put(Literals.ACTIVATED, Literals.FALSE);
                }
                if(contentElement.getName().equalsIgnoreCase("primaryCardCategory")) {
                    String[] value = contentElement.getContent().split("/");
                    dataMapping.put(contentElement.getName(), convertToTitleCase(value[value.length - 1]));
                }else{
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
                            if (Objects.nonNull(referenceResource) && !s.isEmpty() && !panel) {
                                dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                                dataMapping.put(Literals.HeaderMenuService.INNER_DATA, dataJson);
                            } else if (Objects.nonNull(referenceResource) && !s.isEmpty() && panel) {
                                panelDataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                                dataMapping.put("panelData", panelDataJson);
                            }
                        }
                    } else {
                        Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
                        if (Objects.nonNull(referenceResource) && !panel) {
                            dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                            dataMapping.put(Literals.HeaderMenuService.INNER_DATA, dataJson);
                        } else if (Objects.nonNull(referenceResource) && panel) {
                            panelDataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                            dataMapping.put("panelData", panelDataJson);
                        }
                    }
                }
            }
        }

        return dataMapping;
    }
    public  Map<String, Object> getHeaderCFData1(Map<String, Object> stringObjectMap)  {
        LinkedList<Map<String,Object>> data= (LinkedList<Map<String, Object>>) stringObjectMap.get("innerData");
        for(int a=0;a<data.size();a++) {
            if(data.get(a).containsKey("innerData")) {
                LinkedList<Map<String, Object>> levelOneData = (LinkedList<Map<String, Object>>) data.get(a).get("innerData");
                for (int b = 0; b < levelOneData.size(); b++) {
                    if (levelOneData.get(b).containsKey("innerData")) {
                        LinkedList<Map<String, Object>> levelTwoData = (LinkedList<Map<String, Object>>) levelOneData.get(b).get("innerData");
                        for (int c = 0; c < levelTwoData.size(); c++) {
                            if (levelTwoData.get(c).containsKey("innerData")) {
                                LinkedList<Map<String, Object>> levelThreeData = (LinkedList<Map<String, Object>>) levelTwoData.get(c).get("innerData");
                                for (int d = 0; d < levelThreeData.size(); d++) {
                                    if (levelThreeData.get(d).containsKey("innerData")) {
                                        if (levelThreeData.get(d).containsKey("isCreditCard")) {
                                            if (levelThreeData.get(d).get("isCreditCard").toString().equalsIgnoreCase("true")) {
                                                LinkedList<Map<String, Object>> levelFourData = (LinkedList<Map<String, Object>>) levelThreeData.get(d).get("innerData");
                                                Map<String, Object> map = new LinkedHashMap<>();
                                                for (int i = 0; i < levelFourData.size(); i++) {
                                                    if (!map.containsKey(levelFourData.get(i).get("primaryCardCategory").toString())) {
                                                        List<Map<String, Object>> responseList = new LinkedList<>();
                                                        responseList.add(levelFourData.get(i));
                                                        map.put(levelFourData.get(i).get("primaryCardCategory").toString(), responseList);
                                                    } else {
                                                        List<Map<String, Object>> responseList = (List<Map<String, Object>>) map.get(levelFourData.get(i).get("primaryCardCategory").toString());
                                                        responseList.add(levelFourData.get(i));
                                                        map.put(levelFourData.get(i).get("primaryCardCategory").toString(), responseList);
                                                    }
                                                }
                                                levelFourData.clear();
                                                levelFourData.add(map);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        return stringObjectMap;
    }
}