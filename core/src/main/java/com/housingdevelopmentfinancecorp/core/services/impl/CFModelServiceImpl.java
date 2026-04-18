package com.housingdevelopmentfinancecorp.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.services.CfModelService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import org.apache.sling.api.resource.LoginException;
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

@Component(service = CfModelService.class, immediate = true)
public class CFModelServiceImpl implements CfModelService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;

    @Override
    public Map<String, Object> getCFData(String rootPath) {
        Session session = null;
        ResourceResolver resourceResolver = null;
        Map<String, Object> stringObjectMap = new LinkedHashMap<>();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (session.itemExists(rootPath)) {
                Resource resource = resourceResolver.getResource(rootPath);
                stringObjectMap = getFragmentData(resource, new HashMap<>());
            }
        } catch (RuntimeException | RepositoryException | LoginException e) {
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

    public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map) {
        if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
            ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
            return getData(contentFragment);
        } else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
            for (Resource child : resource.getChildren()) {
                if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
                    map.put(child.getName(), getData(contentFragment));
                } else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER) || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER) || child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
                    map.put(child.getName(), getFragmentData(child, new HashMap<>()));
                }
            }
        }
        return map;
    }

    public Map<String, Object> getData(ContentFragment contentFragment) {
        Map<String, Object> dataMapping = new HashMap<>();
        Iterator<ContentElement> elements = contentFragment.getElements();
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            dataMapping.put(contentElement.getName(), contentElement.getContent());
        }
        return dataMapping;
    }

}
