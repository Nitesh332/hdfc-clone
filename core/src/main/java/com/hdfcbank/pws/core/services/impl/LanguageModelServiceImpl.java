package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.*;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.LanguageModelService;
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

import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = LanguageModelService.class, immediate = true)
public class LanguageModelServiceImpl implements LanguageModelService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;
    @Override
    public List<Map<String,Object>>getContentFragmentData(String cfRootPath){
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        List<Map<String,Object>> cfList=new LinkedList<>();
        List<String> fetch = fetchAssetList(executeQuery(generateAssetQuery(cfRootPath), session));
        for (String s : fetch) {
            Resource resource = resourceResolver.getResource(s);
            if (Objects.isNull(resource)) {
                JsonObject responseObj = new JsonObject();
                responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
            }else {
                Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>(), "");
                cfList.add(stringObjectMap);
            }
        }

        return cfList;
    }

    @Override
    public Map<String, Object> getLanguageCFData(String rootPath,String path) {
        Session session = null;
        ResourceResolver resourceResolver;
        Map<String, Object> stringObjectMap= new LinkedHashMap<>();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (session.itemExists(rootPath)) {
                    Resource resource = resourceResolver.getResource(rootPath);
                    if (Objects.isNull(resource)) {
                        JsonObject responseObj = new JsonObject();
                        responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                    }
                    stringObjectMap = getFragmentData(resource, new HashMap<>(),path);
            }

        } catch (RuntimeException | RepositoryException e) {
            log.error("Offers Teaser or tab Model Exception: {}", e.getMessage());
        }finally {
            if (session != null) {
                session.logout();
            }
        }
       return stringObjectMap;
    }
    public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map,String path) {
        if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
            ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
            return getData(resource, contentFragment,path);
        } else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
            for (Resource child : resource.getChildren()) {
                if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
                    map.put(child.getName(), getData(child, contentFragment,path));
                } else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
                    map.put(child.getName(), getFragmentData(child, new HashMap<>(),""));
                }
            }
        }
        return map;
    }

    public Map<String,Object> getData(Resource resource, ContentFragment contentFragment,String path){
        Map<String, Object> dataMapping = new HashMap<>();
        List<Map<String, Object>> dataJson= new LinkedList<>();
        Iterator<ContentElement> elements = contentFragment.getElements();
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
                dataMapping.put(contentElement.getName(), contentElement.getContent());
                addUrlInMap(dataMapping,contentElement,path);
            } else {
                if (contentElement.getContent().length() > 0) {
                    FragmentData contentElementValue = contentElement.getValue();
                    DataType elementValueDataType = contentElementValue.getDataType();
                    if(elementValueDataType.isMultiValue()) {
                        FragmentData elementValue = contentElement.getValue();
                        String[] value = (String[]) elementValue.getValue();
                        for (String s : value) {
                            ResourceResolver resourceResolver = resource.getResourceResolver();
                            Resource referenceResource = resourceResolver.getResource(s);
                            if (Objects.nonNull(referenceResource) && !s.isEmpty()) {
                                dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class)), path));
                                dataMapping.put(Literals.HeaderMenuService.INNER_DATA, dataJson);
                            }
                        }
                    }else {
                        Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
                        if (Objects.nonNull(referenceResource)) {
                            dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class)),path));
                            dataMapping.put(Literals.HeaderMenuService.INNER_DATA,dataJson);
                        }
                    }
                }
            }
        }

        return dataMapping;
    }
    public static   Map<String, Object> addUrlInMap( Map<String, Object> dataMapping, ContentElement contentElement,String path){
        if(contentElement.getName().equalsIgnoreCase(Literals.HeaderMenuService.LANGUAGE_CODE)&&(contentElement.getContent().equalsIgnoreCase("en") || contentElement.getContent().equalsIgnoreCase("english") )){
            dataMapping.put(Literals.HeaderMenuService.HREF,path);
        }else if(contentElement.getName().equalsIgnoreCase(Literals.HeaderMenuService.LANGUAGE_CODE)) {
            dataMapping.put(Literals.HeaderMenuService.HREF,"/"+contentElement.getContent().toLowerCase()+path);
        }
        return dataMapping;
    }
}
