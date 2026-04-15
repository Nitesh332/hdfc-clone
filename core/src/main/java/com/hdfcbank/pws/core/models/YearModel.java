package com.hdfcbank.pws.core.models;

import static com.hdfcbank.pws.core.models.TestTabModel.checkNodeProperty;

import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

import javax.annotation.PostConstruct;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceMetadata;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.api.wrappers.ValueMapDecorator;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.granite.ui.components.ds.DataSource;
import com.adobe.granite.ui.components.ds.SimpleDataSource;
import com.adobe.granite.ui.components.ds.ValueMapResource;
import com.day.cq.commons.jcr.JcrConstants;

@Model(adaptables = {SlingHttpServletRequest.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class YearModel {

    private final Logger log = LoggerFactory.getLogger(YearModel.class);

	@Self
	SlingHttpServletRequest request;
	@OSGiService
	HDFCBankURLConfig hdfcBankURLConfig;

    @SuppressWarnings("java:S3776")
	@PostConstruct
	public void init() {
		String cfPath = HdfcPwsConstants.FORWARD_SLASH + "content/dam/hdfcbankpws/in/en/content-fragments/reports-pdf/financial-disclosures1";
		ResourceResolver resourceResolver = request.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		try {
			if (Objects.nonNull(resourceResolver) && Objects.nonNull(request.getRequestPathInfo().getSuffix())) {
				Resource resource = resourceResolver.getResource(request.getRequestPathInfo().getSuffix());
				if (Objects.nonNull(resource)) {
					Node node = resource.adaptTo(Node.class);
					String nodeValaue = checkNodeProperty(node, "dataReferenceForPDFrow");
					if (!nodeValaue.isEmpty()&&Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
						cfPath = hdfcBankURLConfig.hdfcDamBaseUrl()+nodeValaue;
					}
				}
			}
			Map<String, Object> formVariation = new LinkedHashMap<>();
			if (Objects.nonNull(session)) {

                Resource cfResource = resourceResolver.getResource(cfPath);

                if (Objects.nonNull(cfResource)) {

                    Node node = cfResource.adaptTo(Node.class);

                    formVariation.put("None", "none");
                    if (Objects.nonNull(node)) {
                        NodeIterator nodeIterator = node.getNodes();
                        while (nodeIterator.hasNext()) {
                            Node nextNode = nodeIterator.nextNode();
                            String data = nextNode.getPath();
                            String[] years = data.split("/");
                            String year = years[years.length - 1];
                            String yearValue;
                            if (Objects.nonNull(year) && !year.equalsIgnoreCase(JcrConstants.JCR_CONTENT) && Objects.nonNull(nextNode)) {
                                Node jcrContent = nextNode.getNode(JcrConstants.JCR_CONTENT);
                                if (jcrContent.hasProperty(JcrConstants.JCR_TITLE)) {
                                    yearValue = jcrContent.getProperty(JcrConstants.JCR_TITLE).getString();
                                    formVariation.put(year, yearValue);
                                }
                            }
                        }
                    }
                    List<Resource> valueMapList = new LinkedList<>();

                    Set<String> keys = formVariation.keySet();
                    for (String key : keys) {
                        ValueMap vm = new ValueMapDecorator(new HashMap<>());
                        vm.put("text", formVariation.get(key));
                        vm.put("value", key + "|" + formVariation.get(key));
                        valueMapList.add(new ValueMapResource(request.getResourceResolver(), new ResourceMetadata(),
                                JcrConstants.NT_UNSTRUCTURED, vm));
                    }
                    DataSource dataSource = new SimpleDataSource(valueMapList.iterator());
                    request.setAttribute(DataSource.class.getName(), dataSource);

                }
            }
        } catch (RuntimeException | RepositoryException e) {
            log.error("RepositoryException  e {}", e.getMessage());
        }
    }

}
