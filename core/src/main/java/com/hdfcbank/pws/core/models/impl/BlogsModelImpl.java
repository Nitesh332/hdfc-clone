package com.hdfcbank.pws.core.models.impl;

import com.day.cq.dam.api.DamConstants;

import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.PWSWebConfig;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.models.BlogsModel;
import com.hdfcbank.pws.core.services.BetterMoneyChoiceService;
import com.hdfcbank.pws.core.services.BlogsService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import javax.jcr.*;
import javax.swing.text.Style;
import java.util.*;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		BlogsModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class BlogsModelImpl implements BlogsModel {

	private final Logger log = LoggerFactory.getLogger(this.getClass());

	@ScriptVariable
	ValueMap pageProperties;

	@ScriptVariable
	ValueMap properties;

	@Self
	SlingHttpServletRequest request;
	@Self
	Resource resource;
	@ScriptVariable
	Style currentStyle;
	@ValueMapValue
	String[] category;
	@ValueMapValue
	String[] subCategory;
	@ValueMapValue
	String[] type;
	@ValueMapValue
	String[] tags;

	@SuppressWarnings("java:S6813")
	@Inject
	boolean enableBlogDetailSchema;

	@ValueMapValue
	String rootPath;

	@ValueMapValue
	String cqTagPath;

	@ValueMapValue
	String cfModel;
	@OSGiService
	BlogsService blogsService;
	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	BetterMoneyChoiceService betterMoneyChoiceService;

	@OSGiService
	PWSWebConfig pwsWebConfig;

	@Override
	public List<Map<String, Object>> getBlogsResponse() {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			if ((Objects.nonNull(pageProperties.get(Literals.REFERENCE)) && Objects.isNull(category))
					|| (Objects.nonNull(pageProperties.get(Literals.REFERENCE)) && category.length == 0)) {
				Resource referenceResource = resourceResolver
						.getResource(pageProperties.get(Literals.REFERENCE).toString());
				if (referenceResource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
					return blogsService.getBlogsCFData(pageProperties.get(Literals.REFERENCE).toString());
				}
			} else {
				return blogsService.getBlogsFolderData(pwsWebConfig.getBlogCFURL(), Arrays.asList(category),
						Arrays.asList(subCategory), Arrays.asList(type), Arrays.asList(tags));
			}
			return new LinkedList<>();
		} catch (IllegalArgumentException | UnsupportedOperationException e) {
			log.error("Exception occurred: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return Collections.emptyList();
	}

	@Override
	public Map<String, Object> getBlogsCfData() {
		return betterMoneyChoiceService.getContentFragment(rootPath);
	}

	@Override
	public List<Map<String, Object>> getReletedData() {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource pathResource = resourceResolver.getResource(request.getResource().getPath());
			Node node = pathResource.adaptTo(Node.class);
			NodeIterator nodeIterator = node.getNode("customPathField").getNodes();
			List<String> list = new LinkedList<>();

			while (nodeIterator.hasNext()) {
				Node nodeResponse = nodeIterator.nextNode();
				String path = nodeResponse.getProperty("rootPath").getString();
				list.add(path);
			}
			return blogsService.getReletedCFData(list);

		} catch (RepositoryException e) {
			log.error("Exception occurred: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return Collections.emptyList();
	}

	@Override
	public Map<String, Object> getCategoryData() {
		return blogsService.getCategory(cqTagPath);
	}

	@PostConstruct
	public void init() {
		if (Objects.nonNull(request)) {
			this.resource = request.getResource();
			String resourcePath = request.getResource().getPath();
			this.category = Objects.requireNonNull(request.getResourceResolver().getResource(resourcePath)).getValueMap()
					.get("category", new String[0]);
			this.type = Objects.requireNonNull(request.getResourceResolver().getResource(resourcePath)).getValueMap().get("type", new String[0]);
			this.subCategory = Objects.requireNonNull(request.getResourceResolver().getResource(resourcePath)).getValueMap()
					.get("subCategory", new String[0]);
			this.tags = Objects.requireNonNull(request.getResourceResolver().getResource(resourcePath)).getValueMap()
					.get("tags", new String[0]);
		}
	}


	public Map<String, Object> getCategory() {
		Map<String, Object> map = new LinkedHashMap<>();
		map.put(Literals.OffersTabOrTeaserService.CATEGORY, category);
		map.put(Literals.OffersTabOrTeaserService.SUB_CATEGORY, subCategory);
		map.put("type", type);
		map.put("tags", tags);
		return map;
	}
	@SuppressWarnings("java:S3776")
	@Override
	public String getSchema() {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			StringBuilder schemaString = new StringBuilder();
			if (!enableBlogDetailSchema) {

				JsonObject responseObject = new JsonObject();
				if ((Objects.nonNull(pageProperties.get(Literals.REFERENCE)) && Objects.isNull(category))
						|| (Objects.nonNull(pageProperties.get(Literals.REFERENCE)) && category.length == 0)) {
					Resource referenceResource = resourceResolver
							.getResource(pageProperties.get(Literals.REFERENCE).toString());
					if (referenceResource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
						blogsService.getBlogsCFData(pageProperties.get(Literals.REFERENCE).toString());
						List<Map<String, Object>> mapList = blogsService
								.getBlogsCFData(pageProperties.get(Literals.REFERENCE).toString());
						responseObject.addProperty("@context", "https://schema.org");
						responseObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "BlogPosting");
						for (Map<?, ?> item : mapList) {
							if (item != null) {
								responseObject.addProperty("headline", item.get("title").toString());
								List<List<String>> list = (List<List<String>>) item.get("bannerImage");
								for (List<String> strings : list) {
									String imageUrl = strings.get(0);
									strings.set(0, imageUrl);
								}

								String fullUrl = list.toString();
								responseObject.addProperty("image", fullUrl);
								JsonObject authorObject = new JsonObject();
								authorObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "Person");
								authorObject.addProperty("name", item.get("authorName").toString());
								responseObject.add("author", authorObject);
								JsonObject publisherObject = new JsonObject();
								publisherObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE,
										"Organization");
								publisherObject.addProperty("name", Literals.BRAND_NAME);
								responseObject.add("publisher", publisherObject);
								responseObject.addProperty("datePublished", item.get("dateAndTime").toString());
								responseObject.addProperty("dateModified", "");
							}
						}
					}
				}
				schemaString.append("<script type=\"application/ld+json\">");
				schemaString.append(responseObject);
				schemaString.append("</script>");
			}
			return schemaString.toString();
		} catch (IllegalArgumentException | ClassCastException e) {
			log.error("Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return "";
	}
	@SuppressWarnings("java:S1125")
	public boolean isEnableBlogDetailSchema() {
		return Objects.isNull(enableBlogDetailSchema) ? false : enableBlogDetailSchema;
	}
}