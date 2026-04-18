package com.hdfcbank.pws.core.models;

import com.adobe.granite.ui.components.ds.DataSource;
import com.adobe.granite.ui.components.ds.SimpleDataSource;
import com.adobe.granite.ui.components.ds.ValueMapResource;
import com.day.cq.commons.jcr.JcrConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceMetadata;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.api.wrappers.ValueMapDecorator;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;

import java.util.*;


@Model(adaptables = {SlingHttpServletRequest.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CategorySlider {
    private final Logger log = LoggerFactory.getLogger(CategorySlider.class);
    public static final String FIELD_LABEL = "fieldLabel";
    @Self
    SlingHttpServletRequest request;

    @PostConstruct
    public void init() {
        ResourceResolver resourceResolver = request.getResourceResolver();
//        String cfPath="";
//        if(Objects.nonNull(request.getRequestPathInfo().getSuffixResource().getValueMap().get("cqTagPath"))) {
//            cfPath = request.getRequestPathInfo().getSuffixResource().getValueMap().get("cqTagPath").toString();
//        }
        Resource cfResource = resourceResolver.getResource("/content/cq:tags/hdfc-bank-pws/blogs/category");
        if (Objects.nonNull(cfResource)) {
            try {
                Node nodeDataResponse = cfResource.adaptTo(Node.class);
                NodeIterator nodeIteratorResponse = nodeDataResponse.getNodes();
                List<Resource> valueMapList = new LinkedList<>();
                while (nodeIteratorResponse.hasNext()) {
                    Node node = nodeIteratorResponse.nextNode();
                    if (node.hasProperty(JcrConstants.JCR_TITLE)) {
                        ValueMap vm = new ValueMapDecorator(new HashMap<String, Object>());
                        vm.put("text", node.getProperty(JcrConstants.JCR_TITLE).getString());
                        vm.put("value", node.getProperty(JcrConstants.JCR_TITLE).getString());
                        valueMapList.add(new ValueMapResource(request.getResourceResolver(), new ResourceMetadata(), JcrConstants.NT_UNSTRUCTURED, vm));
                    }
                }
                DataSource dataSource = new SimpleDataSource(valueMapList.iterator());
                request.setAttribute(DataSource.class.getName(), dataSource);
            } catch (RuntimeException | RepositoryException e) {
                log.error("RepositoryException  e {}", e.getMessage());
            }
        }
    }
}
