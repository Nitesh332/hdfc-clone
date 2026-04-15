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
import javax.jcr.Session;
import java.util.*;

@Model(adaptables = { SlingHttpServletRequest.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class QuarterModel {

	private final Logger log = LoggerFactory.getLogger(QuarterModel.class);

	@Self
	SlingHttpServletRequest request;
	@SuppressWarnings("java:S3776")
	@PostConstruct
	public void init() {
		ResourceResolver resourceResolver = request.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		try {
			request.getRequestPathInfo().getSuffix();
			Map<String, Object> formVariation = new HashMap<>();
			if (Objects.nonNull(session)) {

				Resource cfResource = resourceResolver.getResource(
						"/content/dam/hdfcbankpws/in/en/content-fragments/reports-pdf/press-releases/2024");

				if (Objects.nonNull(cfResource)) {

					Node node = cfResource.adaptTo(Node.class);

					if (Objects.nonNull(node)) {
						NodeIterator nodeIterator = node.getNodes();
						while (nodeIterator.hasNext()) {
							String data = nodeIterator.nextNode().getPath();
							String[] years = data.split("/");
							String year = years[years.length - 1];
							if (Objects.nonNull(year) && !year.equalsIgnoreCase(JcrConstants.JCR_CONTENT)) {
								formVariation.put(year, year);
							}
						}
					}
					List<Resource> valueMapList = new LinkedList<>();

					Set<String> keys = formVariation.keySet();
					for (String key : keys) {
						ValueMap vm = new ValueMapDecorator(new HashMap<>());
						vm.put("text", key);
						vm.put("value", formVariation.get(formVariation.get(key)));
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