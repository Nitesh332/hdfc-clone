package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateHeaderAssetQuery;

import java.util.Collections;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;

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
import com.hdfcbank.pws.core.services.HeaderMenuDetailsService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = HeaderMenuDetailsService.class, immediate = true)
public class HeaderMenuDetailsServiceImpl implements HeaderMenuDetailsService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	ResourceHelper resourceHelper;

	private String pagePath = "";

	@Override
	public Map<String, Object> getContentFragmentData(String cfRootPath, String cashPage) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			Map<String, Object> cfMap = new LinkedHashMap<>();
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			if (Objects.isNull(cfRootPath)) {
				cfMap.put(HdfcPwsConstants.MESSAGE, null);
			}
			List<String> fetch = fetchAssetList(executeQuery(generateHeaderAssetQuery(cfRootPath), session));
			for (String s : fetch) {
				List<Map<String, Object>> jsonObjectList = new LinkedList<>();
				Resource resource = resourceResolver.getResource(s);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
				} else {
					Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>());
					if (stringObjectMap.containsKey("text")) {
						String text = stringObjectMap.get("text").toString();
						jsonObjectList.add(stringObjectMap);
						cfMap.put(text, jsonObjectList);
					}
				}
			}
			return cfMap;
		} catch (RuntimeException e) {
			log.error("Exception {}", e.getMessage());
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
	public Map<String, Object> getHeaderCFData(String rootPath, String path) {
		Map<String, Object> stringObjectMap = new LinkedHashMap<>();
		Session session = null;
		pagePath = path;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			if (session.itemExists(rootPath)) {
				Resource resource = resourceResolver.getResource(rootPath);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
				} else {
					stringObjectMap = getFragmentData(resource, new HashMap<>());
				}
			}

		} catch (RuntimeException | RepositoryException e) {
			log.error("Offers Teaser or tab Model Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		getHeaderCFData1(stringObjectMap);
		return stringObjectMap;
	}

	@Override
	public Map<String, Object> getFooterCFData(String rootPath, String path) {
		Map<String, Object> stringObjectMap = new LinkedHashMap<>();

		Session session = null;
		pagePath = path;
		ResourceResolver resourceResolver = null;

		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			if (session.itemExists(rootPath)) {
				Resource resource = resourceResolver.getResource(rootPath);
				if (Objects.isNull(resource)) {
					JsonObject responseObj = new JsonObject();
					responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
				} else {
					stringObjectMap = getFragmentData(resource, new HashMap<>());
				}
			}

		} catch (RuntimeException | RepositoryException e) {
			log.error("Offers Teaser or tab Model Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return stringObjectMap;
	}

	@Override
	public Map<String, Object> getAdaptedFragment(Resource resource, Map<String, Object> stringObjectMap) {
		Iterable<Resource> children = resource.getChildren();
		for (Resource child : children) {
			if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
				ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
				stringObjectMap.put(contentFragment.getName(), contentFragment);
			} else if (child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
					|| child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
					|| child.getResourceType().equals(JcrConstants.NT_FOLDER)) {
				Map<String, Object> adaptedFragment = getAdaptedFragment(child, new HashMap<>());
				if (adaptedFragment.size() > 0)
					stringObjectMap.put(child.getName(), adaptedFragment);
			}
		}
		return stringObjectMap;
	}

	@Override
	public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map) {
		if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
			ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
			return getData(resource, contentFragment);
		} else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
				|| resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
				|| resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
			for (Resource child : resource.getChildren()) {
				if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
					ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
					map.put(child.getName(), getData(child, contentFragment));
				} else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
						|| child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
						|| child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
					map.put(child.getName(), getFragmentData(child, new HashMap<>()));
				}
			}
		}
		return map;
	}
	@SuppressWarnings("java:S3776")
	public Map<String, Object> getData(Resource resource, ContentFragment contentFragment) {
		Map<String, Object> dataMapping = new HashMap<>();
		List<Map<String, Object>> dataJson = new LinkedList<>();
		List<Map<String, Object>> panelDataJson = new LinkedList<>();
		List<Map<String, Object>> loginData = new LinkedList<>();
		Iterator<ContentElement> elements = contentFragment.getElements();
		boolean panel = false;
		boolean loginList = false;
		while (elements.hasNext()) {
			ContentElement contentElement = elements.next();

			if (contentElement.getName().contains("panel")) {
				panel = true;
			}
			if (contentElement.getName().contains(Literals.HeaderMenuService.LOGIN_LIST)) {
				loginList = true;
			}
			if (contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)||contentElement.getName().equalsIgnoreCase("fragmentRefrence")||contentElement.getName().equalsIgnoreCase("loginList")) {
				if (contentElement.getContent().length() > 0) {
					FragmentData contentElementValue = contentElement.getValue();
					DataType elementValueDataType = contentElementValue.getDataType();
					if (elementValueDataType.isMultiValue()) {
						FragmentData elementValue = contentElement.getValue();
						String[] value = (String[]) elementValue.getValue();
						for (String s : value) {
							ResourceResolver resourceResolver = resource.getResourceResolver();
							Resource referenceResource = resourceResolver.getResource(s);
							if (Objects.nonNull(referenceResource) && !s.isEmpty() && !panel && !loginList) {
								dataJson.add(getData(resource,Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
								dataMapping.put(Literals.INNER_DATA, dataJson);
							} else if (Objects.nonNull(referenceResource) && !s.isEmpty() && panel && !loginList) {
								panelDataJson.add(getData(resource,
										Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
								dataMapping.put("panelData", panelDataJson);
							} else if (Objects.nonNull(referenceResource) && !s.isEmpty() && !panel && loginList) {
								loginData.add(getData(resource,
										Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
								dataMapping.put(Literals.HeaderMenuService.LOGIN_LIST, loginData);
							}
						}
					} else {
						Resource referenceResource = resource.getResourceResolver()
								.getResource(contentElement.getContent());
						if (Objects.nonNull(referenceResource) && !panel && !loginList) {
							dataJson.add(getData(resource,
									Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
							dataMapping.put(Literals.INNER_DATA, dataJson);
						} else if (Objects.nonNull(referenceResource) && panel && !loginList) {
							panelDataJson.add(getData(resource,
									Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
							dataMapping.put("panelData", panelDataJson);
						} else if (Objects.nonNull(referenceResource) && !panel && loginList) {
							loginData.add(getData(resource,
									Objects.requireNonNull(referenceResource.adaptTo(ContentFragment.class))));
							dataMapping.put(Literals.HeaderMenuService.LOGIN_LIST, loginData);
						}
					}
				}
			}else {
				if (contentElement.getName().equals(Literals.HeaderMenuService.CATEGORY_PATH) && (pagePath
						.startsWith(contentElement.getContent())
						|| (pagePath.startsWith("/content/experience-fragments/hdfcbankpws/in/en") && contentElement
						.getContent().startsWith("/content/hdfcbankpws/in/en/personal-banking")))) {
					dataMapping.put(Literals.ACTIVATED, Literals.TRUE);
				} else if (contentElement.getName().equals(Literals.HeaderMenuService.CATEGORY_PATH)) {
					dataMapping.put(Literals.ACTIVATED, Literals.FALSE);
				}
				if (contentElement.getName().equalsIgnoreCase("primaryCardCategory")) {
					String[] values=contentElement.getContent().split("\n");
					List<String> list=new LinkedList<>();
					for(int i=0;i<values.length;i++) {
						String[] value = values[i].split(HdfcPwsConstants.FORWARD_SLASH);
						list.add(convertToTitleCase(value[value.length - 1]));
					}
					dataMapping.put(contentElement.getName(),list);
				} else {
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				}
			}
		}

		return dataMapping;
	}
	@SuppressWarnings("java:S3776")
	public Map<String, Object> getHeaderCFData1(Map<String, Object> stringObjectMap) {
		if (stringObjectMap.containsKey(Literals.INNER_DATA)) {
			LinkedList<Map<String, Object>> data = (LinkedList<Map<String, Object>>) stringObjectMap.get(Literals.INNER_DATA);
			for (Map<String, Object> datum : data) {
				if (datum.containsKey(Literals.INNER_DATA)) {
					LinkedList<Map<String, Object>> levelOneData = (LinkedList<Map<String, Object>>) datum
							.get(Literals.INNER_DATA);
					for (Map<String, Object> levelOneDatum : levelOneData) {
						if (levelOneDatum.containsKey(Literals.INNER_DATA)) {
							LinkedList<Map<String, Object>> levelTwoData = (LinkedList<Map<String, Object>>) levelOneDatum.get(Literals.INNER_DATA);
							for (Map<String, Object> levelTwoDatum : levelTwoData) {
								if (levelTwoDatum.containsKey(Literals.INNER_DATA)) {
									LinkedList<Map<String, Object>> levelThreeData = (LinkedList<Map<String, Object>>) levelTwoDatum.get(Literals.INNER_DATA);
									for (Map<String, Object> levelThreeDatum : levelThreeData) {
										if (levelThreeDatum.containsKey(Literals.INNER_DATA) && (levelThreeDatum.containsKey("isCreditCard") && (levelThreeDatum.get("isCreditCard").toString()
														.equalsIgnoreCase("true")))) {
													LinkedList<Map<String, Object>> levelFourData = (LinkedList<Map<String, Object>>) levelThreeDatum.get(Literals.INNER_DATA);
													Map<String, Object> map = new LinkedHashMap<>();
                                            for (Map<String, Object> levelFourDatum : levelFourData) {
                                                List<String> listValue = (List<String>) levelFourDatum.get(Literals.SlingModelService.PRIMARY_CARD_CATEGORY);
                                                for (int j = 0; j < listValue.size(); j++) {
                                                    if (!map.containsKey(listValue.get(j))) {
                                                        List<Map<String, Object>> responseList = new LinkedList<>();
                                                        responseList.add(levelFourDatum);
														map.put(listValue.get(j), responseList);
                                                    } else {
                                                        List<Map<String, Object>> responseList = (List<Map<String, Object>>) map
                                                                .get(listValue.get(j));
                                                        responseList.add(levelFourDatum);
                                                        map.put(listValue.get(j), responseList);
                                                    }
                                                }
                                            }
                                            levelFourData.clear();
                                            levelFourData.add(map);


										}
									}
								}
							}
						}
					}
				}
			}
		}
		return stringObjectMap;
	}
}