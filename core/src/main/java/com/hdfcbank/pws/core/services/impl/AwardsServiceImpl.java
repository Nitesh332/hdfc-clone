package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.AwardsService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import javax.jcr.*;
import java.util.*;
@Component(service = AwardsService.class, immediate = true)
public class AwardsServiceImpl implements AwardsService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;
    @Override
    public Map<String, Object> getAwardsCFData(String rootPath) {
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
                stringObjectMap = getFragmentData(resource, new HashMap<>());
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
    public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map) throws RepositoryException {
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

    public Map<String,Object> getData(Resource resource, ContentFragment contentFragment) throws RepositoryException {
        Map<String, Object> dataMapping = new HashMap<>();
        List<Map<String, Object>> dataJson= new LinkedList<>();
        Iterator<ContentElement> elements = contentFragment.getElements();
        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)&&!contentElement.getName().equalsIgnoreCase("awardsLink")) {
                dataMapping.put(contentElement.getName(), contentElement.getContent());
            }else if (contentElement.getName().equalsIgnoreCase("awardsLink")){
                Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
                dataMapping.put(Literals.HeaderMenuService.INNER_DATA,getContentFragmentVariation(referenceResource));
            }else {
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
                                dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                                dataMapping.put(Literals.HeaderMenuService.INNER_DATA, dataJson);
                            }
                        }
                    }else {
                        Resource referenceResource = resource.getResourceResolver().getResource(contentElement.getContent());
                        if (Objects.nonNull(referenceResource)) {
                            dataJson.add(getData(resource, Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
                            dataMapping.put(Literals.HeaderMenuService.INNER_DATA,dataJson);
                        }
                    }
                }
            }
        }

        return dataMapping;
    }
    public  List<Map<String,Object>> getContentFragmentVariation(Resource resource) throws RepositoryException {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        List<Map<String,Object>> responseArray = new LinkedList<>();
        Node node = resource.adaptTo(Node.class);
        if (Objects.nonNull(resourceResolver)) {
            String nodePath = node.getPath();
            Resource resolverData = resourceResolver.getResource(nodePath +Literals.SlingModelService.JCR_CONTENT_DATA);
            Node nodeData = resolverData.adaptTo(Node.class);
            NodeIterator variationIterator = nodeData.getNodes();
            while (variationIterator.hasNext()) {
               Map<String,Object> responseMap=new LinkedHashMap<>();
                Node variationNode = variationIterator.nextNode();
                // Get properties (fields) of the variation
                PropertyIterator propertyIterator = variationNode.getProperties();
                while (propertyIterator.hasNext()) {
                    Property property = propertyIterator.nextProperty();
                    String propertyName = property.getName();
                    if (!propertyName.startsWith("jcr:") && !propertyName.equals(com.day.crx.JcrConstants.JCR_PRIMARYTYPE) && !propertyName.contains("@")) {
                        String value = property.getValue().getString();
                        responseMap.put(propertyName, value);
                    }
                }
                if (!responseMap.entrySet().isEmpty()) {
                    responseArray.add(responseMap);
                }
            }
        }
        return responseArray;
    }
}
