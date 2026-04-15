package com.hdfcbank.pws.core.services.impl;


import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonArray;

import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.BranchLocatorService;

import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;

@Component(service = BranchLocatorService.class, immediate = true)
public class BranchLocatorServiceImpl implements BranchLocatorService {
    @Reference
    ResourceHelper resourceHelper;
    public final Logger log = LoggerFactory.getLogger(this.getClass());

    @Override
    public JsonArray cityList(String path) {

        ResourceResolver resourceResolver = null;
        JsonArray responseArray = new JsonArray();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            Resource resource = resourceResolver.getResource(path);
            Node node = resource.adaptTo(Node.class);
            NodeIterator nodeIterator = node.getNodes();
            while (nodeIterator.hasNext()) {
                JsonObject responseObject = new JsonObject();
                Node stateNode = nodeIterator.nextNode();
                String state = stateNode.getName();
                NodeIterator nodeNodes = stateNode.getNodes();
                JsonArray cityArray = new JsonArray();
                while (nodeNodes.hasNext()) {
                    Node cityNode = nodeNodes.nextNode();
                    if (!cityNode.getName().equalsIgnoreCase(JcrConstants.JCR_CONTENT)) {
                        cityArray.add(cityNode.getName().replaceAll("\\s+", "_"));
                    }
                }
                responseObject.add(state.replaceAll("\\s+", "_"), cityArray);
                responseArray.add(responseObject);
            }
            return responseArray;
        } catch (RuntimeException | RepositoryException e) {
            log.error("Exception : ", e);
        }
        return responseArray;
    }

}
