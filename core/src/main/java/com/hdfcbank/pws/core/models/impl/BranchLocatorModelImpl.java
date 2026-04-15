package com.hdfcbank.pws.core.models.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.wcm.api.policies.ContentPolicy;
import com.day.cq.wcm.api.policies.ContentPolicyManager;
import com.hdfcbank.pws.core.models.BranchLocatorModel;
import com.hdfcbank.pws.core.services.LanguageModelService;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.*;

import javax.jcr.*;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.*;

@Model(adaptables = {
        Resource.class }, adapters = BranchLocatorModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BranchLocatorModelImpl implements BranchLocatorModel {
    @Self
    Resource componentResource;
    private final Logger log = LoggerFactory.getLogger(this.getClass());

    @ValueMapValue
    String branchLocatorCfPath;

    @SlingObject
    ResourceResolver resourceResolver;
    @OSGiService
    LanguageModelService languageModelService;

    @Override
    public List<Map<String, Object>> getAllBranchData() {
        return languageModelService.getContentFragmentData(branchLocatorCfPath);
    }

    @Override
    public Map<String, Object> getCFBranchData() {
        return languageModelService.getLanguageCFData(branchLocatorCfPath, "");
    }

    public List<Map<String, String>> getValue() {
        List<Map<String, String>> faqMap = new ArrayList<>();

        if (resourceResolver == null || componentResource == null) {
            log.error("ResourceResolver or ComponentResource is null");
            return faqMap;
        }

        try {
            ContentPolicyManager policyManager = resourceResolver.adaptTo(ContentPolicyManager.class);
            if (policyManager == null) {
                log.error("ContentPolicyManager adaptation failed");
                return faqMap;
            }

            ContentPolicy contentPolicy = policyManager.getPolicy(componentResource);
            if (contentPolicy == null) {
                log.warn("No content policy found for component: {}", componentResource.getPath());
                return faqMap;
            }

            Resource policyResource = resourceResolver.getResource(contentPolicy.getPath());
            if (policyResource == null) {
                log.error("Policy resource not found at path: {}", contentPolicy.getPath());
                return faqMap;
            }

            Node node = policyResource.adaptTo(Node.class);
            if (node == null || !node.hasNode("callToActionsTemplate")) {
                log.warn("callToActionsTemplate node not found");
                return faqMap;
            }

            Node jcrNode = node.getNode("callToActionsTemplate");
            NodeIterator nodeIterator = jcrNode.getNodes();
            while (nodeIterator.hasNext()) {
                Map<String, String> map = new HashMap<>();
                Node nodeValue = nodeIterator.nextNode();
                PropertyIterator iterator = nodeValue.getProperties();
                while (iterator.hasNext()) {
                    Property property = iterator.nextProperty();
                    if (!property.getName().equalsIgnoreCase(JcrConstants.JCR_PRIMARYTYPE)) {
                        map.put(property.getName(), property.getValue().getString());
                    }
                }
                faqMap.add(map);
            }

        } catch (RepositoryException e) {
            log.error("RepositoryException while retrieving policy data", e);
        }

        // Do not close resourceResolver if it's injected!
        return faqMap;
    }

}
