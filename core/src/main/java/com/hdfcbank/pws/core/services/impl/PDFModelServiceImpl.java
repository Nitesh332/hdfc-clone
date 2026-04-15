package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateAssetQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateQuarterSort;

import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;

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
import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.PDFModelService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = PDFModelService.class, immediate = true)
public class PDFModelServiceImpl implements PDFModelService {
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
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>(), "");

					cfList.add(stringObjectMap);
				}
			}
			return cfList;
		} catch (RuntimeException e) {
			log.error(Literals.EXCEPTION_CONSTANT, e.getMessage());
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
	public Map<String, Object> getCFInvestorData(String cfRootPath) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			List<Map<String, Object>> cfList = new LinkedList<>();
			List<String> fetch = fetchAssetList(executeQuery(generateQuarterSort(cfRootPath), session));
			for (String s : fetch) {
				Resource resource = resourceResolver.getResource(s);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>(), "");
					if (!stringObjectMap.isEmpty()) {
						cfList.add(stringObjectMap);
					}
				}
			}
			return getFormatData(cfList);
		} catch (RuntimeException e) {
			log.error(Literals.EXCEPTION_CONSTANT, e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return Collections.emptyMap();
	}

	@Override
	public JsonObject getCFData(String cfRootPath) {

		JsonObject categoryObject = new JsonObject();
		JsonObject responseObject = new JsonObject();
		if (Objects.isNull(cfRootPath)) {
			categoryObject.add(HdfcPwsConstants.MESSAGE + "rootPathisNull", null);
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
			log.error("Exception : {}", e.getMessage());
		} finally {
			if (resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return responseObject;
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
				addYearInMap(dataMapping, resource.getPath());
				addUrlInMap(dataMapping, contentElement, path);
				String[] data = resource.getPath().split(HdfcPwsConstants.FORWARD_SLASH);
				dataMapping.put(Literals.Pdf.YEARS, data[data.length - 4]);
				dataMapping.put(Literals.Pdf.PARTICULARS, data[data.length - 3]);
				dataMapping.put(Literals.Pdf.QUARTERS, data[data.length - 2]);
				dataMapping.put("path", resource.getPath());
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

	public static Map<String, Object> addYearInMap(Map<String, Object> dataMapping, String path) {
		String[] parts = path.split(HdfcPwsConstants.FORWARD_SLASH);
		if (parts.length >= 4) {
			dataMapping.put(Literals.Pdf.MONTHS, parts[parts.length - 2]);
			dataMapping.put(Literals.Pdf.QUARTERS, parts[parts.length - 3]);
			dataMapping.put(Literals.Pdf.YEARS, parts[parts.length - 4]);
		}
		return dataMapping;
	}

	public static JsonObject addYearInObject(JsonObject dataObject, String path) {
		String[] parts = path.split(HdfcPwsConstants.FORWARD_SLASH);
		if (parts.length >= 4) {
			dataObject.addProperty(Literals.Pdf.MONTHS, parts[parts.length - 2]);
			dataObject.addProperty(Literals.Pdf.QUARTERS, parts[parts.length - 3]);
			dataObject.addProperty(Literals.Pdf.YEARS, parts[parts.length - 4]);
		}
		return dataObject;
	}

	public String convertAndDisplay(String path) {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			if (path.isEmpty()) {
				return "";
			}
			Resource resource = resourceResolver.getResource(path);
			Asset asset = resource.adaptTo(Asset.class);
			Map<String, Object> valueMap = asset.getMetadata();
			long bytes = Long.parseLong(valueMap.get(DamConstants.DAM_SIZE).toString());
			if (bytes < 1024) {
				return bytes + "bytes";
			} else if (bytes < 1024 * 1024) {
				double kilobytes = bytesToKilobytes(bytes);
				return formatMB(kilobytes) + "KB";
			} else {
				double megabytes = bytesToMegabytes(bytes);
				return formatMB(megabytes) + "MB";
			}
		} catch (RuntimeException e) {
			log.error(Literals.EXCEPTION_CONSTANT, e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return "";
	}

	public static String formatMB(double mb) {
		DecimalFormat df = new DecimalFormat("#.00");
		return df.format(mb);
	}

	public static double bytesToKilobytes(long bytes) {
		return bytes / 1024.0;
	}

	public static double bytesToMegabytes(long bytes) {
		return bytes / (1024.0 * 1024.0);
	}

	public Map<String, Object> getFormatData(List<Map<String, Object>> cfResponse) {
		Map<String, Object> years = new HashMap<>();
		List<String> quarterOrder = Arrays.asList("q1-jan-mar", "q2-apr-jun", "q3-jul-sep", "q4-oct-dec");

		for (Map<String, Object> response : cfResponse) {
			String year = (String) response.get(Literals.Pdf.YEARS);
			String particulars = (String) response.get(Literals.Pdf.PARTICULARS);
			String quarter = (String) response.get(Literals.Pdf.QUARTERS);

			years.computeIfAbsent(year, k -> new LinkedList<>());

			List<Map<String, Object>> yearList = (List<Map<String, Object>>) years.get(year);
			Map<String, Object> particularsMap = findParticulars(yearList, particulars);

			if (particularsMap != null) {
				List<Map<String, Object>> particularList = (List<Map<String, Object>>) particularsMap
						.get(Literals.INNER_DATA);
				Map<String, Object> quarterMap = findQuarter(particularList, quarter);

				if (quarterMap != null) {
					List<Map<String, Object>> data = (List<Map<String, Object>>) quarterMap.get(quarter);
					data.add(response);
				} else {
					Map<String, Object> newQuarterMap = new LinkedHashMap<>();
					List<Map<String, Object>> dataList = new LinkedList<>();
					dataList.add(response);
					newQuarterMap.put(quarter, dataList);
					particularList.add(newQuarterMap);
				}
			} else {
				Map<String, Object> newParticulars = new HashMap<>();
				newParticulars.put(Literals.Pdf.PARTICULARS, particulars);
				List<Map<String, Object>> newInnerList = new LinkedList<>();
				Map<String, Object> newQuarterMap = new HashMap<>();
				List<Map<String, Object>> quarterList = new LinkedList<>();
				quarterList.add(response);
				newQuarterMap.put(quarter, quarterList);
				newInnerList.add(newQuarterMap);
				newParticulars.put(Literals.INNER_DATA, newInnerList);
				yearList.add(newParticulars);
			}
		}
		sortYears(years, quarterOrder);

		return years;
	}

	private Map<String, Object> findParticulars(List<Map<String, Object>> yearList, String particulars) {
		for (Map<String, Object> particular : yearList) {
			if (particular.get(Literals.Pdf.PARTICULARS).toString().equalsIgnoreCase(particulars)) {
				return particular;
			}
		}
		return Collections.emptyMap();
	}

	private Map<String, Object> findQuarter(List<Map<String, Object>> particularList, String quarter) {
		for (Map<String, Object> quarterMap : particularList) {
			if (quarterMap.containsKey(quarter)) {
				return quarterMap;
			}
		}
		return Collections.emptyMap();
	}

	private void sortYears(Map<String, Object> years, List<String> quarterOrder) {
		for (Object value : years.values()) {
			List<Map<String, Object>> yearList = (List<Map<String, Object>>) value;
			yearList.sort((m1, m2) -> {
				String q1 = (String) m1.get(Literals.Pdf.QUARTERS);
				String q2 = (String) m2.get(Literals.Pdf.QUARTERS);
				return Integer.compare(quarterOrder.indexOf(q1), quarterOrder.indexOf(q2));
			});
		}
	}

	public List<Map<String, Object>> getData(List<Map<String, Object>> cfResponse) {
		List<Map<String, Object>> cfData = new LinkedList<>();
		Map<String, Object> years = new HashMap<>();
		for (Map<String, Object> response : cfResponse) {
			if (years.containsKey(response.get(Literals.Pdf.YEARS))) {
				List<Map<String, Object>> months = (List<Map<String, Object>>) years.get(response.get(Literals.Pdf.YEARS));
				months.add(response);
				years.put((String) response.get(Literals.Pdf.YEARS), months);
			} else {
				years = new HashMap<>();
				List<Map<String, Object>> particular = new LinkedList<>();
				Map<String, Object> particulars = new HashMap<>();
				Map<String, Object> quarters = new HashMap<>();
				List<Map<String, Object>> quarter = new LinkedList<>();
				List<Map<String, Object>> month = new LinkedList<>();
				Map<String, Object> months = new HashMap<>();
				List<Map<String, Object>> listResponse = new LinkedList<>();
				listResponse.add(response);
				months.put((String) response.get(Literals.Pdf.MONTHS), listResponse);
				month.add(response);
				quarters.put((String) response.get(Literals.Pdf.QUARTERS), months);
				quarter.add(quarters);
				particulars.put((String) response.get(Literals.Pdf.MONTHS), quarter);
				particular.add(particulars);
				years.put((String) response.get(Literals.Pdf.YEARS), particular);
				cfData.add(years);
			}
		}
		return cfData;
	}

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
				addYearInObject(contentDataObject, resource.getPath());
			}
		}
		return contentDataObject;
	}

	@Override
	public List<String> foldersDate(String rootPath) {
		List<String> list = new ArrayList<>();
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Resource cfResource = resourceResolver.getResource(rootPath);
		try {
			if (Objects.nonNull(cfResource)) {
				Node node = cfResource.adaptTo(Node.class);
				if (Objects.nonNull(node)) {
					NodeIterator nodeIterator = node.getNodes();
					while (nodeIterator.hasNext()) {
						String data = nodeIterator.nextNode().getPath();
						String[] years = data.split(HdfcPwsConstants.FORWARD_SLASH);
						String year = years[years.length - 1];
						if (Objects.nonNull(year) && !year.equalsIgnoreCase(JcrConstants.JCR_CONTENT)) {
							list.add(year);
						}

					}
				}
			}
		} catch (RuntimeException | RepositoryException e) {
			log.error("Exception --> {}", e.getMessage());
		} finally {
			if (resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return list;
	}
}
