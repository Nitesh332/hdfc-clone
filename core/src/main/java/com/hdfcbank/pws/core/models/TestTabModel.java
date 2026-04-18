package com.hdfcbank.pws.core.models;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.FragmentData;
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
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.util.*;

import static com.hdfcbank.pws.core.utils.QueryUtility.checkStringValueIsNull;

@Model(adaptables = {SlingHttpServletRequest.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class TestTabModel {

    private final Logger log = LoggerFactory.getLogger(TestTabModel.class);

    @Self
    SlingHttpServletRequest request;

    @PostConstruct
    public void init()   {
        String cfPath = "/content/dam/hdfcbankpws/calculator-icons/calcualtor";
        ResourceResolver resourceResolver = request.getResourceResolver();
        try {
            if (Objects.nonNull(resourceResolver) && Objects.nonNull(request.getRequestPathInfo().getSuffix())) {
                Resource resource = resourceResolver.getResource(request.getRequestPathInfo().getSuffix());
                if (Objects.nonNull(resource)) {
                    Node node = resource.adaptTo(Node.class);
                    String nodeValaue = checkNodeProperty(node, "iconFragmentPath");
                    if (!nodeValaue.isEmpty()) {
                        cfPath = nodeValaue;
                    }
                }
            }

            Session session = resourceResolver.adaptTo(Session.class);
            Map<String, Object> formVariation = new HashMap<>();

            if (Objects.nonNull(session)) {

                Resource cfResource = resourceResolver.getResource(cfPath);

                if (Objects.nonNull(cfResource)) {
                    ContentFragment contentFragment = cfResource.adaptTo(ContentFragment.class);

                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData value = next.getValue();
                            if (Objects.nonNull(value.getValue())) {
                                formVariation.put(checkStringValueIsNull(next.getName()), value.getValue());
                            }

                        }
                    }
                    List<Resource> valueMapList = new LinkedList<>();
                    String[] data = (String[]) formVariation.get("iconName");
                    for (int i = 0; i < data.length; i++) {
                        ValueMap vm = new ValueMapDecorator(new HashMap<String, Object>());
                        vm.put("text", data[i]);
                        vm.put("value", data[i]);
                        valueMapList.add(new ValueMapResource(request.getResourceResolver(), new ResourceMetadata(),
                                JcrConstants.NT_UNSTRUCTURED, vm));
                    }
                    DataSource dataSource = new SimpleDataSource(valueMapList.iterator());
                    request.setAttribute(DataSource.class.getName(), dataSource);
                }
            }
        } catch (RuntimeException |RepositoryException e) {
            log.error("RepositoryException  e {}", e.getMessage());
        }
    }

    public static String checkNodeProperty(Node node, String nodePropertyValue) throws RepositoryException {
        String value = "";
        if (Objects.nonNull(node)) {
            if (node.hasProperty(nodePropertyValue)) {
                value = node.getProperty(nodePropertyValue).getString();
            }
        }
        return value;
    }
}