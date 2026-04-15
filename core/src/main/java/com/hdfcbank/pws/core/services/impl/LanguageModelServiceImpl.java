package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.services.impl.BlogsServiceImpl.tagValue;
import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateAssetQuery;

import java.text.DecimalFormat;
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
import org.apache.sling.api.resource.ResourceResolverFactory;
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
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.LanguageModelService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = LanguageModelService.class, immediate = true)
public class LanguageModelServiceImpl implements LanguageModelService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference

    ResourceHelper resourceHelper;

    @Reference
    ResourceResolverFactory resourceResolverFactory;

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
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                } else {
                    Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>(), "");
                    cfList.add(stringObjectMap);
                }
            }
            return cfList;
        } catch (RuntimeException e) {
            log.error("Exception e {}", e.getMessage());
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
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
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
		Map<String, Object> dataMapping = new HashMap<>();
		List<Map<String, Object>> dataJson = new LinkedList<>();
		Iterator<ContentElement> elements = contentFragment.getElements();
		while (elements.hasNext()) {
			ContentElement contentElement = elements.next();
			if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
				if (contentElement.getName().equalsIgnoreCase("pdfUrl")) {
					dataMapping.put("pdfSize", convertAndDisplay(contentElement.getContent()));
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				} else if (contentElement.getName().equalsIgnoreCase("contactdetails")) {
					FragmentData elementValue = contentElement.getValue();
					String[] value = (String[]) elementValue.getValue();
					List<String> list = new LinkedList<>();
					Collections.addAll(list, value);
					dataMapping.put(contentElement.getName(), list);
				} else {
					dataMapping.put(contentElement.getName(), contentElement.getContent());
				}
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

    public String convertAndDisplay(String path) {
        ResourceResolver resourceResolver = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            Resource resource = resourceResolver.getResource(path);
            Asset asset = resource.adaptTo(Asset.class);
            long bytes = Long.parseLong(asset.getMetadata().get(DamConstants.DAM_SIZE).toString());
            if (bytes < 1024) {
                return bytes + "bytes";
            } else if (bytes < 1024 * 1024) {
                double kilobytes = bytesToKilobytes(bytes);
                return kilobytes + "KB";
            } else {
                double megabytes = bytesToMegabytes(bytes);
                return formatMB(megabytes) + "MB";
            }
        } catch (RuntimeException e) {
            log.error("Exception {}", e.getMessage());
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
}
