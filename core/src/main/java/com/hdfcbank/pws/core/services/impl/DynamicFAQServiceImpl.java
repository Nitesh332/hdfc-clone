package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.DynamicFAQService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.text.DecimalFormat;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = DynamicFAQService.class, immediate = true)
public class DynamicFAQServiceImpl implements DynamicFAQService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference

	ResourceHelper resourceHelper;

	@Override
	public List<Map<String, Object>> getContentFragmentData(String cfRootPath) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			List<Map<String, Object>> cfList = new LinkedList<>();
			List<String> fetch = fetchAssetList(executeQuery(generateAssetQuery(cfRootPath), session));

			for (String s : fetch) {
				Resource resource = resourceResolver.getResource(s);
				if (resource == null) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>(), "");
					cfList.add(stringObjectMap);
				}
			}
			return cfList;
		} catch (IllegalArgumentException e) {
			log.error("IllegalArgumentException occurred: {}", e.getMessage(), e);
		} catch (ClassCastException e) {
			log.error("ClassCastException occurred: {}", e.getMessage(), e);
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
	public List<Map<String, Object>> getCFDynamicFAQData(String cfRootPath) {
		ResourceResolver resourceResolver = null;
		List<Map<String, Object>> cfList = new LinkedList<>();
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Session session = resourceResolver.adaptTo(Session.class);
			List<String> fetch = fetchAssetList(executeQuery(generateDynamicFAQResponse(cfRootPath), session));

			for (String s : fetch) {
				Resource resource = resourceResolver.getResource(s);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>(), "");

					cfList.add(stringObjectMap);
				}
			}
		} catch (RuntimeException e) {
			log.error("Exception {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return cfList;
	}

	@Override
	public JsonObject getCFData(String cfRootPath) {

		JsonObject categoryObject = new JsonObject();
		JsonObject responseObject = new JsonObject();
		if (Objects.isNull(cfRootPath)) {
			categoryObject.add(HdfcPwsConstants.MESSAGE + "Root Path is Null", null);
			return categoryObject;
		}

		JsonArray jsonArray = new JsonArray();
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		List<String> fetch = fetchAssetList(executeQuery(generateAssetQuery(cfRootPath), session));
		try {
			for (String s : fetch) {
				Resource resource = resourceResolver.getResource(s);
				jsonArray.add(getFragmentDataObject(resource, categoryObject));
			}
			responseObject.add("response", jsonArray);
		} catch (RuntimeException e) {
			log.error("Exception --> {}", e.getMessage());
		} finally {
			if (resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session.isLive()) {
				session.logout();
			}
		}
		return responseObject;
	}

	@Override
	public JsonObject getDynamicFAQData(String cfRootPath) {

		JsonObject categoryObject = new JsonObject();
		JsonObject responseObject = new JsonObject();
		if (Objects.isNull(cfRootPath)) {
			categoryObject.add(HdfcPwsConstants.MESSAGE + "Root Path is Null", null);
			return categoryObject;
		}

		JsonArray jsonArray = new JsonArray();
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		List<String> fetch = fetchAssetList(executeQuery(generateDynamicFAQResponse(cfRootPath), session));
		try {
			for (String s : fetch) {
				Resource resource = resourceResolver.getResource(s);
				jsonArray.add(getFragmentDataObject(resource, categoryObject));
			}
			responseObject.add("response", jsonArray);
		} catch (RuntimeException e) {
			log.error("Exception --> {}", e.getMessage());
		} finally {
			if (resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session.isLive()) {
				session.logout();
			}
		}
		return responseObject;
	}

	@SuppressWarnings("java:S3776")
	@Override
	public JsonObject getFaqCategoryData(String rootPath) {
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Session session = resourceResolver.adaptTo(Session.class);
		JsonObject mainJsonObject = new JsonObject();

		if (!rootPath.isEmpty()) {
			try {
				List<String> fetch = fetchAssetList(executeQuery(categoryFAQResponse(rootPath), session));
				for (String s : fetch) {
					String[] parts = s.split(HdfcPwsConstants.FORWARD_SLASH);
					if (parts.length >= 9) {
						String category = parts[8];
						String subCategory = parts.length > 9 ? parts[9] : "";

						JsonObject categoryObject;
						JsonArray innerDataArray;

						if (mainJsonObject.has(category)) {
							categoryObject = mainJsonObject.getAsJsonObject(category);
							categoryObject.addProperty(Literals.TITLE, convertToTitleCase(category));
							innerDataArray = categoryObject.getAsJsonArray(Literals.INNER_DATA);
						} else {
							categoryObject = new JsonObject();
							innerDataArray = new JsonArray();
							categoryObject.addProperty(Literals.TITLE, convertToTitleCase(category));
							categoryObject.add(Literals.INNER_DATA, innerDataArray);
							mainJsonObject.add(category, categoryObject);
						}

						JsonObject innerData = new JsonObject();
						innerData.addProperty(Literals.TITLE, convertToTitleCase(subCategory));
						innerData.addProperty(Literals.VALUE, subCategory);

						if (!(innerData.get(Literals.TITLE).getAsString().isEmpty()
								&& innerData.get(Literals.VALUE).getAsString().isEmpty())) {
							innerDataArray.add(innerData);
						}
					}
				}
			} catch (IllegalArgumentException | ClassCastException e) {
				log.error("Illegal argument or class cast exception occurred: {}", e.getMessage(), e);
			} finally {
				if (resourceResolver.isLive()) {
					resourceResolver.close();
				}
				if (session != null && session.isLive()) {
					session.logout();
				}
			}
		}
		return mainJsonObject;
	}
	@Override
	public List<Map<String, Object>> getFAQCategoryDataModel(String rootPath) {
		JsonObject faqCategoryData = getFaqCategoryData(rootPath);
		List<Map<String, Object>> list = new ArrayList<>();
		for (Map.Entry<String, JsonElement> entry : faqCategoryData.entrySet()) {
			JsonObject valueObject = entry.getValue().getAsJsonObject();
			Map<String, Object> map = new HashMap<>();
			map.put(Literals.TITLE, valueObject.get(Literals.TITLE).getAsString());
			JsonArray innerDataArray = valueObject.getAsJsonArray(Literals.INNER_DATA);
			List<Map<String, String>> innerDataList = new ArrayList<>();
			for (JsonElement innerElement : innerDataArray) {
				JsonObject innerObject = innerElement.getAsJsonObject();
				Map<String, String> innerMap = new HashMap<>();
				innerMap.put(Literals.TITLE, innerObject.get(Literals.TITLE).getAsString());
				innerMap.put(Literals.VALUE, innerObject.get(Literals.VALUE).getAsString());
				innerDataList.add(innerMap);
			}
			map.put(Literals.INNER_DATA, innerDataList);
			list.add(map);
		}
		return list;
	}

	public JsonObject getFragmentDataObject(Resource resource, JsonObject jsonObject) {
		String resourceType = resource.getResourceType();
		if (resourceType.equals(DamConstants.NT_DAM_ASSET)) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			return getContentFragment(resource, contentFragment);
		} else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
				|| resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
				|| resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
			for (Resource child : resource.getChildren()) {
				if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					jsonObject.add(child.getName(), getContentFragment(child, contentFragment));
				} else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
						|| child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
						|| child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
					jsonObject.add(child.getName(), getFragmentDataObject(child, new JsonObject()));
				}
			}
			return jsonObject;
		} else {
			JsonObject responseObj = new JsonObject();
			responseObj.addProperty(HdfcPwsConstants.MESSAGE,
					"The provided path doesn't contain the content fragment please check");
			return responseObj;
		}
	}

	@Override
	public Map<String, Object> getLanguageCFData(String rootPath, String path) {
		Session session = null;
		ResourceResolver resourceResolver = null;
		Map<String, Object> stringObjectMap = new LinkedHashMap<>();
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			if (session.itemExists(rootPath)) {
				Resource resource = resourceResolver.getResource(rootPath);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				}
				stringObjectMap = getFragmentData(resource, new HashMap<>(), path);
			}

		} catch (RuntimeException | RepositoryException e) {
			log.error("Offers Teaser or tab Model Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null) {
				session.logout();
			}
		}
		return stringObjectMap;
	}

	public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map, String path) {
		if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			return getData(resource, contentFragment, path);
		} else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
				|| resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
				|| resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
			for (Resource child : resource.getChildren()) {
				if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					map.put(child.getName(), getData(child, contentFragment, path));
				} else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
						|| child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
						|| child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
					map.put(child.getName(), getFragmentData(child, new HashMap<>(), ""));
				}
			}
		}
		return map;
	}

	@SuppressWarnings("java:S3776")
	public Map<String, Object> getData(Resource resource, ContentFragment contentFragment, String path) {
		Map<String, Object> dataMapping = new LinkedHashMap<>();
		List<Map<String, Object>> dataJson = new LinkedList<>();
		Iterator<ContentElement> elements = contentFragment.getElements();
		while (elements.hasNext()) {
			ContentElement contentElement = elements.next();
			if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {

				if (contentElement.getName().equalsIgnoreCase("pdfUrl")) {
					dataMapping.put("pdfSize", convertAndDisplay(contentElement.getContent()));
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				} else {
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				}
				addCategory(dataMapping, resource.getPath());
				addUrlInMap(dataMapping, contentElement, path);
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
								dataJson.add(getData(resource,
										Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class)),
										path));
								dataMapping.put(Literals.INNER_DATA, dataJson);
							}
						}
					} else {
						Resource referenceResource = resource.getResourceResolver()
								.getResource(contentElement.getContent());
						if (Objects.nonNull(referenceResource)) {
							dataJson.add(getData(resource,
									Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class)), path));
							dataMapping.put(Literals.INNER_DATA, dataJson);
						}
					}
				}
			}
		}

		return dataMapping;
	}

	public static Map<String, Object> addUrlInMap(Map<String, Object> dataMapping, ContentElement contentElement,
			String path) {
		if (contentElement.getName().equalsIgnoreCase(Literals.HeaderMenuService.LANGUAGE_CODE)
				&& (contentElement.getContent().equalsIgnoreCase("en")
						|| contentElement.getContent().equalsIgnoreCase("english"))) {
			dataMapping.put(Literals.HeaderMenuService.HREF, path);
		} else if (contentElement.getName().equalsIgnoreCase(Literals.HeaderMenuService.LANGUAGE_CODE)) {
			dataMapping.put(Literals.HeaderMenuService.HREF, HdfcPwsConstants.FORWARD_SLASH + contentElement.getContent().toLowerCase() + path);
		}
		return dataMapping;
	}

	public static Map<String, Object> addCategory(Map<String, Object> dataMapping, String path) {
		String[] parts = path.split(HdfcPwsConstants.FORWARD_SLASH);
		if (parts.length >= 4) {
			// Extract the last four values
			dataMapping.put("subCategory", parts[parts.length - 2]);
			dataMapping.put("category", parts[parts.length - 3]);
			// months,quarters,particulars,years
		}
		return dataMapping;
	}

	public static JsonObject addCategoryInObject(JsonObject dataObject, String path) {
		String[] parts = path.split(HdfcPwsConstants.FORWARD_SLASH);
		if (parts.length >= 4) {
			dataObject.addProperty("subCategory", parts[parts.length - 2]);
			dataObject.addProperty("category", parts[parts.length - 3]);
		}
		return dataObject;
	}

	public String convertAndDisplay(String path) {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource resource = resourceResolver.getResource(path);

			if (resource == null) {
				log.error("Resource not found for path: {}", path);
				return "";
			}

			Asset asset = resource.adaptTo(Asset.class);

			if (asset == null) {
				log.error("Asset could not be adapted for resource at path: {}", path);
				return "";
			}

			String sizeMetadata = asset.getMetadata().get(DamConstants.DAM_SIZE).toString();
			long bytes=convertIntoLong(sizeMetadata,path);
			if (bytes < 1024) {
				return bytes + "bytes";
			} else if (bytes < 1024 * 1024) {
				double kilobytes = bytesToKilobytes(bytes);
				return formatMB(kilobytes) + " KB";
			} else {
				double megabytes = bytesToMegabytes(bytes);
				return formatMB(megabytes) + "MB";
			}
		} catch (IllegalArgumentException | ClassCastException e) {
			log.error("Exception occurred while processing path: {}", path, e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return "";
	}

	public static String formatMB(double mb) {
		DecimalFormat df = new DecimalFormat("#.00"); // Format to 2 decimal places
		return df.format(mb); // Append "MB" for clarity
	}

	public static double bytesToKilobytes(long bytes) {
		return bytes / 1024.0; // Use 1024.0 for double division
	}

	public static double bytesToMegabytes(long bytes) {
		return bytes / (1024.0 * 1024.0); // Convert bytes to megabytes
	}

	@SuppressWarnings("java:S3776")
	public JsonObject getContentFragment(Resource resource, ContentFragment contentFragment) {
		Iterator<ContentElement> elements = contentFragment.getElements();
		JsonObject contentDataObject = new JsonObject();
		while (elements.hasNext()) {
			ContentElement contentElement = elements.next();
			if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
				contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
				if (contentElement.getName().equalsIgnoreCase("pdfUrl")) {
					contentDataObject.addProperty("pdfSize", convertAndDisplay(contentElement.getContent()));
					contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
				} else {
					contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
				}
				addCategoryInObject(contentDataObject, resource.getPath());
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
							if (Objects.nonNull(referenceResource)) {
								contentDataObject.add(referenceResource.getName(), getContentFragment(resource,
										Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
							}
						}
					} else {
						Resource referenceResource = resource.getResourceResolver()
								.getResource(contentElement.getContent());
						if (Objects.nonNull(referenceResource)) {
							contentDataObject.add(referenceResource.getName(), getContentFragment(resource,
									Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
						}
					}
				}
			}
		}
		return contentDataObject;
	}
	public long convertIntoLong(String sizeMetadata,String path){
		long bytes = 0;
		try {
			bytes = Long.parseLong(sizeMetadata);
		} catch (NumberFormatException e) {
			log.error("Failed to parse asset size metadata for path: {} with value: {}", path, sizeMetadata,e);
		}
		return bytes;
	}
}