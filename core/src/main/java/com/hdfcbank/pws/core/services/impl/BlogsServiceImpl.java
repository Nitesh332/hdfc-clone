package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.GlobalUtil.getDateStringByTimeZone;
import static com.hdfcbank.pws.core.utils.QueryUtility.checkStringValueIsNull;
import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;
import static com.hdfcbank.pws.core.utils.QueryUtility.getBlogsResponse;
import java.time.OffsetDateTime;
import java.util.*;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.BlogsService;
import com.hdfcbank.pws.core.services.HDFCDmService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = BlogsService.class, immediate = true)
public class BlogsServiceImpl implements BlogsService {
	public final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	ResourceHelper resourceHelper;
	@Reference
	HDFCDmService hdfcDmService;
	@SuppressWarnings("java:S1192")
	@Override
	public List<Map<String, Object>> getBlogsFolderData(String rootPath, List<String> category,
														List<String> subCategory, List<String> type, List<String> tags) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			Map<String, Object> cfMap = new LinkedHashMap<>();
			List<Map<String, Object>> jsonObjectList = new LinkedList<>();
			if (Objects.isNull(rootPath)) {
				cfMap.put(HdfcPwsConstants.MESSAGE, null);
				jsonObjectList.add(cfMap);
				return jsonObjectList;
			}
			List<String> fetch = fetchAssetList(
					executeQuery(getBlogsResponse(rootPath, category, subCategory, type, tags), session));
			for (String s : fetch) {

				Resource resource = resourceResolver.getResource(s);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					cfMap = getFragmentData(resource, new LinkedHashMap<>());
					jsonObjectList.add(cfMap);
				}
			}
			if (jsonObjectList.size() > 1) {
				jsonObjectList.sort((map1, map2) -> {
					Long t1 = getTimestamp(map1.get("dateAndTimeSorting"));
					Long t2 = getTimestamp(map2.get("dateAndTimeSorting"));
					return t2.compareTo(t1);
				});
			}

			jsonObjectList.forEach(m -> m.remove("dateAndTimeSorting"));

			return jsonObjectList;
		} catch (RuntimeException e) {
			log.error(Literals.OFFERS_TEASER_OR_TAB_MODEL_EXCEPTION, e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return Collections.emptyList();
	}

	@Override
	public List<Map<String, Object>> getBlogsCFData(String rootPath) {
		Map<String, Object> stringObjectMap;
		Session session = null;
		ResourceResolver resourceResolver = null;
		List<Map<String, Object>> responseList = new LinkedList<>();
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			if (session.itemExists(rootPath)) {
				Resource resource = resourceResolver.getResource(rootPath);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					stringObjectMap = getFragmentData(resource, new LinkedHashMap<>());
					responseList.add(stringObjectMap);
				}
			}

		} catch (RuntimeException | RepositoryException e) {
			log.error(Literals.OFFERS_TEASER_OR_TAB_MODEL_EXCEPTION, e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return responseList;
	}

	@Override
	public List<Map<String, Object>> getReletedCFData(List<String> rootPath) {
		Map<String, Object> stringObjectMap;
		Session session = null;
		ResourceResolver resourceResolver = null;
		List<Map<String, Object>> responseList = new LinkedList<>();
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			for (String s : rootPath) {
				if (session.itemExists(s)) {
					Resource resource = resourceResolver.getResource(s);
					if (Objects.isNull(resource)) {
						JsonObject responseObj = new JsonObject();
						responseObj.addProperty(HdfcPwsConstants.MESSAGE,
								HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
					} else {
						stringObjectMap = getFragmentData(resource, new LinkedHashMap<>());
						responseList.add(stringObjectMap);
					}
				}
			}

		} catch (RuntimeException | RepositoryException e) {
			log.error(Literals.OFFERS_TEASER_OR_TAB_MODEL_EXCEPTION, e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return responseList;
	}

	public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map) {
		if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			return getCFData(resource, contentFragment);
		} else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
				|| resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
				|| resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
			for (Resource child : resource.getChildren()) {
				if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					map.put(child.getName(), getCFData(child, contentFragment));
				} else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
						|| child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
						|| child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
					map.put(child.getName(), getFragmentData(child, new LinkedHashMap<>()));
				}
			}
		}
		return map;
	}
	@SuppressWarnings({"java:S3776","java:S7158","java:S6541"})
	public Map<String, Object> getCFData(Resource resource, ContentFragment contentFragment) {
		Map<String, Object> dataMapping = new HashMap<>();
		List<Map<String, Object>> dataJson = new LinkedList<>();
		Iterator<ContentElement> elements = contentFragment.getElements();
		String imageFormat = "";
		while (elements.hasNext()) {
			ContentElement contentElement = elements.next();
			if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)
					&& !contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.BLOG_FRAGMENT_REFERENCE)) {
				if (contentElement.getName().equalsIgnoreCase("tags")
						|| contentElement.getName().equalsIgnoreCase("category")) {
					String[] s = contentElement.getContent().split("\n");
					if (s.length != 1) {
						dataMapping.put(contentElement.getName(),tagValue(s));
					} else {
						String[] value = contentElement.getContent().split("/");
						String data = value[value.length - 1];
						dataMapping.put(contentElement.getName(), convertToTitleCase(data));
					}
				} else if(contentElement.getName().equalsIgnoreCase("subCategory")){
					String[] s = contentElement.getContent().split("\n");
					if (s.length != 1) {
						dataMapping.put(contentElement.getName(),tagValue(s));
					} else {
						dataMapping.put(contentElement.getName(),s);
					}
				} else if (contentElement.getName().equalsIgnoreCase("dmPreset")) {
					imageFormat = contentElement.getContent();
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				} else if (contentElement.getName().contains("Image") || contentElement.getName().contains("image")) {
					dataMapping.put(contentElement.getName(), imageFormatInList(contentElement, hdfcDmService, imageFormat));
				} else if (contentElement.getName().equalsIgnoreCase("dateAndTime")) {
					String rawDate = contentElement.getContent();
					dataMapping.put(checkStringValueIsNull(contentElement.getName()),
							getDateStringByTimeZone("MMM dd,yyyy", contentElement.getContent()));
					dataMapping.put("dateAndTimeSorting", rawDate);
				} else {
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				}
			} else {
				if (contentElement.getContent().length() > 0) {
					FragmentData contentElementValue = contentElement.getValue();
					DataType elementValueDataType = contentElementValue.getDataType();
					if (elementValueDataType.isMultiValue()) {
						FragmentData elementValue = contentElement.getValue();
						String[] value = (String[]) elementValue.getValue();
						for (String s : value) {
							ResourceResolver resourceResolver = resource.getResourceResolver();
							Resource referenceResource = resourceResolver.getResource(s);
							if (Objects.nonNull(referenceResource) && !s.isEmpty()) {
								dataJson.add(getCFData(resource,
										Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
								dataMapping.put(Literals.INNER_DATA, dataJson);
							}
						}
					} else {
						Resource referenceResource = resource.getResourceResolver()
								.getResource(contentElement.getContent());
						if (Objects.nonNull(referenceResource)) {
							dataJson.add(getCFData(resource,
									Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
							dataMapping.put(Literals.INNER_DATA, dataJson);
						}
					}
				}
			}
		}

		return dataMapping;
	}

	@Override
	public Map<String, Object> getCategory(String cqTagPath) {
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Resource resource = resourceResolver.getResource(cqTagPath);
		Map<String, Object> formVariation = new HashMap<>();
		try {
			Node node = resource.adaptTo(Node.class);
			NodeIterator nodeIterator = node.getNodes();
			List<String> allSubCategory = new LinkedList<>();
			while (nodeIterator.hasNext()) {
				Node categoryNode = nodeIterator.nextNode();
				List<String> list = new LinkedList<>();
				if (categoryNode.hasNodes()) {
					NodeIterator iterator = categoryNode.getNodes();
					while (iterator.hasNext()) {
						Node subCategoryNode = iterator.nextNode();
						String subCategory = subCategoryNode.getProperty(JcrConstants.JCR_TITLE).getString();
						list.add(subCategory);
						allSubCategory.add(subCategory);
					}
				}
				formVariation.put(categoryNode.getProperty(JcrConstants.JCR_TITLE).getString(), list);
			}
			formVariation.put("All", allSubCategory);
		} catch (RuntimeException | RepositoryException e) {
			log.error("RepositoryException  e {}", e.getMessage());
		} finally {
			if (resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return formVariation;
	}

	public static String imageFormat(Iterator<ContentElement> elements) {
		while (elements.hasNext()) {
			ContentElement contentElement = elements.next();
			if (contentElement.getName().equalsIgnoreCase("dmPreset")) {
				return contentElement.getContent();
			}
		}
		return "";
	}

	public List<List<String>> imageFormatInList(ContentElement contentElement, HDFCDmService hdfcDmService, String imageFormat) {
		String[] value = contentElement.getContent().split("\n");
		List<List<String>> listData = new LinkedList<>();
		for (String item : value) {
			List<String> list = new LinkedList<>();
			String[] s = item.split("\\|");
			for (String element : s) {
				if (element.contains("/content/dam/hdfcbankpws/in/en")) {
					list.add(hdfcDmService.getImageFormatURL(element, true, imageFormat));
				} else {
					list.add(element);
				}
			}
			listData.add(list);
		}
		return listData;
	}

	public static List<String> tagValue(String[] s) {
		List<String> list = new LinkedList<>();
		if(Objects.nonNull(s)) {
			for (String item : s) {
				String[] value = item.split("/");
				list.add(convertToTitleCase(value[value.length - 1]));
			}
		}
		return list;
	}

	@SuppressWarnings("java:S2221")
	private Long getTimestamp(Object dateObj) {
		if (dateObj == null) return 0L;

		String dateStr = String.valueOf(dateObj);
		try {
			// Direct parse of "2025-08-06T15:09:00.000+05:30"
			return OffsetDateTime.parse(dateStr).toInstant().toEpochMilli();
		} catch (Exception e) {
			log.error("Invalid ISO date format in sorting key: {}", dateStr);
			return 0L;
		}
	}
}
