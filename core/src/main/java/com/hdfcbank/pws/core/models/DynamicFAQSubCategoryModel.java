package com.hdfcbank.pws.core.models;

import static com.hdfcbank.pws.core.models.TestTabModel.checkNodeProperty;
import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToSmallCase;

import java.util.HashMap;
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

@Model(adaptables = { SlingHttpServletRequest.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class DynamicFAQSubCategoryModel {

	private final Logger log = LoggerFactory.getLogger(DynamicFAQSubCategoryModel.class);

	@Self
	SlingHttpServletRequest request;
	@OSGiService
	HDFCBankURLConfig hdfcBankURLConfig;

	@SuppressWarnings("java:S3776")
	@PostConstruct
	public void init() {
		String cfPath = HdfcPwsConstants.FORWARD_SLASH + "content/dam/hdfcbankpws/in/en/content-fragments/reports-pdf/press-releases/2024/q1-jan-mar";
		ResourceResolver resourceResolver = request.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		try {
			if (Objects.nonNull(request.getRequestPathInfo().getSuffix())) {
				Resource resource = resourceResolver.getResource(request.getRequestPathInfo().getSuffix());
				if (Objects.nonNull(resource)) {
					Node node = resource.adaptTo(Node.class);
					String yearList = checkNodeProperty(node, "yearList");
					String nodeValaue = checkNodeProperty(node, "dataReferenceForPDFrow");
					if (!nodeValaue.isEmpty()) {
						cfPath = hdfcBankURLConfig.hdfcDamBaseUrl()+nodeValaue + HdfcPwsConstants.FORWARD_SLASH + convertToSmallCase(yearList);
					}
				}
			}
			Map<String, Object> formVariation = new HashMap<>();
			if (Objects.nonNull(session)) {

				Resource cfResource = resourceResolver.getResource(cfPath);

				if (Objects.nonNull(cfResource)) {

					Node node = cfResource.adaptTo(Node.class);

					if (Objects.nonNull(node)) {
						NodeIterator nodeIterator = node.getNodes();
						while (nodeIterator.hasNext()) {
							String data = nodeIterator.nextNode().getPath();
							String[] years = data.split("/");
							String year = years[years.length - 1];
							if (Objects.nonNull(year) && !year.equalsIgnoreCase(JcrConstants.JCR_CONTENT)) {
								Resource jcrResource = resourceResolver.getResource(data + HdfcPwsConstants.FORWARD_SLASH + JcrConstants.JCR_CONTENT);
								Node jcrNode = jcrResource.adaptTo(Node.class);
								if (jcrNode.hasProperty(JcrConstants.JCR_TITLE)) {
									String value = jcrNode.getProperty(JcrConstants.JCR_TITLE).getString();
									formVariation.put(value, value);
								}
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
