package com.hdfcbank.pws.core.models;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToSmallCase;

import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Objects;

import javax.annotation.PostConstruct;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceMetadata;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.api.wrappers.ValueMapDecorator;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.granite.ui.components.ds.DataSource;
import com.adobe.granite.ui.components.ds.SimpleDataSource;
import com.adobe.granite.ui.components.ds.ValueMapResource;
import com.day.cq.commons.jcr.JcrConstants;
import com.hdfcbank.pws.core.constants.Literals;

@Model(adaptables = { SlingHttpServletRequest.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BlogsSubCategoryModel {
	private final Logger log = LoggerFactory.getLogger(BlogsSubCategoryModel.class);

	@Self
	SlingHttpServletRequest request;

	@ScriptVariable
	ValueMap pageProperties;

	@SuppressWarnings("java:S3776")
	@PostConstruct
	public void init() {
		ResourceResolver resourceResolver = request.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		String cfPath;
		if (Objects.nonNull(pageProperties.get(Literals.REFERENCE))
				&& !pageProperties.get(Literals.REFERENCE).toString().isEmpty()) {
			cfPath = pageProperties.get(Literals.REFERENCE).toString();
		} else {
			cfPath = HdfcPwsConstants.FORWARD_SLASH + "content/cq:tags/hdfc-bank-pws/blogs/category";
		}
		if (Objects.nonNull(session)) {
			Resource cfResource = resourceResolver.getResource(cfPath);
			if (Objects.nonNull(cfResource)) {
				try {
					Node node = cfResource.adaptTo(Node.class);
					String path = node.getProperty("category").getString();
					Resource subCategoryResource = resourceResolver
							.getResource(cfPath + "/" + convertToSmallCase(path));
					Node subCategoryNode = subCategoryResource.adaptTo(Node.class);
					NodeIterator nodeIterator = subCategoryNode.getNodes();
					List<String> list = new LinkedList<>();
					while (nodeIterator.hasNext()) {
						Node node1 = nodeIterator.nextNode();
						list.add(node1.getProperty(JcrConstants.JCR_TITLE).getString());
					}
					List<Resource> valueMapList = new LinkedList<>();
					for (String s : list) {
						ValueMap vm = new ValueMapDecorator(new HashMap<>());
						vm.put("text", s);
						vm.put("value", s);
						valueMapList.add(new ValueMapResource(request.getResourceResolver(), new ResourceMetadata(),
								JcrConstants.NT_UNSTRUCTURED, vm));
					}
					DataSource dataSource = new SimpleDataSource(valueMapList.iterator());
					request.setAttribute(DataSource.class.getName(), dataSource);
				} catch (RuntimeException | RepositoryException e) {
					log.error("RepositoryException  e {}", e.getMessage());
				} finally {
					if (resourceResolver.isLive()) {
						resourceResolver.close();
					}
					if (session.isLive()) {
						session.logout();
					}
				}
			}
		}
	}

}
