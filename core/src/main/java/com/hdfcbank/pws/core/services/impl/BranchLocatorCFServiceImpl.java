package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCBankBranchLocatorConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.BranchLocatorCFService;
import com.hdfcbank.pws.core.services.BranchLocatorService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.LoginException;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.util.*;
import static com.hdfcbank.pws.core.utils.QueryUtility.*;
import com.day.cq.search.PredicateGroup;
import com.day.cq.search.Query;
import com.day.cq.search.QueryBuilder;
import com.day.cq.search.result.Hit;
import com.day.cq.search.result.SearchResult;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

@SuppressWarnings("squid:S2221")
@Component(service = BranchLocatorCFService.class, immediate = true)
public class BranchLocatorCFServiceImpl implements BranchLocatorCFService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;
    @Reference
    BranchLocatorService branchLocatorService;
    JsonObject stateObject=new JsonObject();

    @Reference
    HDFCBankBranchLocatorConfig hdfcBankBranchLocatorConfig;

    @Reference
    QueryBuilder queryBuilder;

    @Override
    public JsonArray branchLocatorCFResponse(String state, String city) {
        if(stateObject.size()==0) {
            getBranchLocatorCFResponse();
        }
        JsonArray cityArray = new JsonArray(); // Default to an empty array
        if (stateObject.has(state) && stateObject.get(state).isJsonObject()) {
            JsonObject cityObject = stateObject.getAsJsonObject(state);
            if (cityObject.has(city) && cityObject.get(city).isJsonArray()) {
                cityArray = cityObject.getAsJsonArray(city);
            }
        }
        return cityArray;
    }

    @Override
    public JsonArray getBranchesByPincode(String type,String pincode) {
        return getBranchLocatorData(type,pincode);
    }

    @Override
    public JsonArray getBranchesByCity(String type,String city) {
        return getBranchLocatorData(type,city);
    }

    private JsonArray getBranchLocatorData(String propertyName, String propertyValue) {
        JsonArray branchArray = new JsonArray();
        Map<String, String> queryMap = new HashMap<>();

       /*
        queryMap.put("path", "/content/dam/hdfcbankpws/in/en/content-fragments/branch-locator");
        queryMap.put("type", "dam:Asset");
        queryMap.put("boolproperty", "jcr:content/contentFragment");
        queryMap.put("boolproperty.value", "true");
        queryMap.put("property", "jcr:content/data/master/" + propertyName);
        queryMap.put("property.value", propertyValue);
        queryMap.put("property.operation", "equalsIgnoreCase");
        queryMap.put("p.limit", "-1");*/


        queryMap.put("path", HdfcPwsConstants.BRANCH_LOCATOR_CF_PATH);
        queryMap.put("type", "dam:Asset");
        queryMap.put("boolproperty", "jcr:content/contentFragment");
        queryMap.put("boolproperty.value", "true");
        queryMap.put("property", "jcr:content/data/master/" + propertyName);
        queryMap.put("property.value", propertyValue + "%");
        queryMap.put("property.operation", "like");
        queryMap.put("p.limit", "-1");

        try (ResourceResolver resolver = resourceHelper.getResourceResolver()) {
            Session session = resolver.adaptTo(Session.class);

            if (session == null || queryBuilder == null) {
                log.warn("Cannot execute query: Session or QueryBuilder is null");
                return branchArray;
            }

            Query query = queryBuilder.createQuery(PredicateGroup.create(queryMap), session);
            SearchResult result = query.getResult();

            log.debug("Branch Locator Query Statement: {}", result.getQueryStatement());

            for (Hit hit : result.getHits()) {
                try {
                    Resource resource = hit.getResource();
                    if (resource != null) {
                        ContentFragment fragment = resource.adaptTo(ContentFragment.class);
                        if (fragment != null) {
                            branchArray.add(getContentFragmentData(fragment));
                        }
                    }
                } catch (RepositoryException e) {
                    log.error("Error retrieving resource for hit: {}", hit.getPath(), e);
                }
            }
        } catch (LoginException e) {
            log.error("ResourceResolver login failed for {}={}", propertyName, propertyValue, e);
        } catch (RepositoryException e) {
            log.error("JCR Repository error during branch locator search", e);
        } catch (RuntimeException e) {
            log.error("Unexpected runtime error while processing branch fragments", e);
        }

        return branchArray;
    }

    @Activate
    @Modified
    @Override
    public void getBranchLocatorCFResponse(){
        ResourceResolver resourceResolver = null;
        Session session = null;
        JsonArray responseArray = branchLocatorService.cityList(hdfcBankBranchLocatorConfig.getCFBaseUrl());
        JsonObject responseObject=new JsonObject();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            for (int i = 0; i < responseArray.size(); i++) {
                Set<String> keys = responseArray.get(i).getAsJsonObject().keySet();
                for (String key : keys) {
                    JsonArray jsonArrayResponse = responseArray.get(i).getAsJsonObject().get(key).getAsJsonArray();
                    JsonObject cityObject=new JsonObject();
                    getStateContentFragment(jsonArrayResponse,responseArray,i,resourceResolver,session,cityObject,key);
                    responseObject.add(key,cityObject);
                }
            }
        } catch (RuntimeException e) {
            log.error("Exception e {}", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        stateObject=responseObject;
    }

    public JsonObject getFragmentData(Resource resource, JsonObject jsonObject) {
        if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
            ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
            jsonObject= getContentFragmentData(contentFragment);
        }
        return jsonObject;
    }

    public JsonObject getContentFragmentData(ContentFragment contentFragment) {
        Iterator<ContentElement> elements = contentFragment.getElements();
        JsonObject contentDataObject = new JsonObject();
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
        }
        return contentDataObject;
    }
    public void getStateContentFragment(JsonArray jsonArrayResponse, JsonArray responseArray,int i,ResourceResolver resourceResolver,Session session,JsonObject cityObject,String key){
        for (int j = 0; j < jsonArrayResponse.size(); j++) {
            JsonObject responseObject=responseArray.get(i).getAsJsonObject();
            if(responseObject.has(key)) {
                String cityValue = responseObject.get(key).getAsJsonArray().get(j).getAsString();
                JsonArray jsonArray = new JsonArray();
                List<String> fetch = fetchAssetList(executeQuery(branchLocatorAssetQuery(hdfcBankBranchLocatorConfig.getCFBaseUrl()+"/" + key.replace("_"," ") + "/" + cityValue.replace("_"," ")), session));
                getCityContentFragment(fetch, resourceResolver, jsonArray);
                cityObject.add(cityValue, jsonArray);
            }
        }
    }
    public void getCityContentFragment(List<String> fetch,ResourceResolver resourceResolver,JsonArray jsonArray){
        for (String s : fetch) {
            Resource resource = resourceResolver.getResource(s);
            if (Objects.isNull(resource)) {
                JsonObject responseObj = new JsonObject();
                responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
            } else {
                jsonArray.add(getFragmentData(resource, new JsonObject()));
            }
        }
    }
}
