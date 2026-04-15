	package com.hdfcbank.pws.core.models.impl;

import com.day.cq.dam.api.DamConstants;
import com.hdfcbank.pws.core.models.HeaderMenuModel;
import com.hdfcbank.pws.core.services.HeaderCasingService;
import com.hdfcbank.pws.core.services.HeaderMenuDetailsService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceNotFoundException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.*;

@Model(adaptables = {
		SlingHttpServletRequest.class }, adapters = HeaderMenuModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HeaderMenuModelImpl implements HeaderMenuModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@Inject
	public String levelFiveData;

    @Inject
    public String segmentValue;

    @ValueMapValue
    String dataRefrence;

	@Inject
	String dataRefrenceQuickLink;

	@Self
	SlingHttpServletRequest request;
	@OSGiService
	HeaderMenuDetailsService headerMenuDetailsService;

	List<Map<String, String>> firstLevelMenu;
	List<Map<String, String>> secondLevelMenu;
	List<Map<String, String>> thirdLevelMenu;

	@OSGiService
	HeaderCasingService headerCasingService;
	@OSGiService
	ResourceHelper resourceHelper;

	@PostConstruct
	public void init() {
		if (Objects.nonNull(dataRefrenceQuickLink)) {
			dataRefrence = dataRefrenceQuickLink;
		}
		if (Objects.nonNull(this.levelFiveData)) {
			this.firstLevelMenu = new ArrayList<>();
			this.secondLevelMenu = new ArrayList<>();
			this.thirdLevelMenu = new ArrayList<>();
			List<Map<String, String>> listOfMap = convertStringToListOfMap(this.levelFiveData);
			for (int menuIndex = 0; menuIndex < listOfMap.size(); menuIndex++) {
				if (menuIndex % 3 == 0) {
					this.firstLevelMenu.add(listOfMap.get(menuIndex));
				} else if (menuIndex % 3 == 1) {
					this.secondLevelMenu.add(listOfMap.get(menuIndex));
				} else {
					this.thirdLevelMenu.add(listOfMap.get(menuIndex));
				}
			}
		}
	}

	public static List<Map<String, String>> convertStringToListOfMap(String str) {
		List<Map<String, String>> listOfMap = new LinkedList<>();
		String[] mapElements = str.split("}, \\{");
		for (String element : mapElements) {
			String cleanedElement = element.replace("{", "").replace("}", "").replace("[","").replace("]","");
			String[] keyValuePairs = cleanedElement.split(", ");
			Map<String, String> map = new LinkedHashMap<>();
			for (String pair : keyValuePairs) {
				String[] keyValue = pair.split("=");
				if (keyValue.length > 1) {
					map.put(keyValue[0].trim(), keyValue[1].trim());
				} else if (Objects.nonNull(keyValue[0])) {
					map.put(keyValue[0].trim(), "");
				}
			}
			listOfMap.add(map);
		}
		return listOfMap;
	}

	@Override
	public Map<String, Object> getContentFragmentData() {
		logger.debug("Fragment Data {}",dataRefrence);
		return headerMenuDetailsService.getContentFragmentData(dataRefrence, "");
	}

	@Override
	public Map<String, Object> getFooterCFData() {
		logger.debug("FooterCF Data {}",dataRefrence);
		if (!headerCasingService.getFooterCFCasingData(dataRefrence).isEmpty()) {
			return headerCasingService.getFooterCFCasingData(dataRefrence);
		}
		Map<String, Object> footerMenuDataMap = headerMenuDetailsService.getFooterCFData(dataRefrence, "");
		headerCasingService.setFooterCFCasingData(dataRefrence, footerMenuDataMap);
		return footerMenuDataMap;
	}

	@Override
	public Map<String, Object> getHeaderCFData() {
		logger.debug("Header CF Data {}",dataRefrence);
		if(Objects.isNull(dataRefrence)||dataRefrence.isEmpty()){
			return Collections.emptyMap();
		}else {
			return headerMenuDetailsService.getHeaderCFData(dataRefrence, request.getPathInfo());
		}
	}

	@Override
	public List<Map<String, String>> getFirstLevelMenu() {
		return firstLevelMenu;
	}

	@Override
	public List<Map<String, String>> getSecondLevelMenu() {
		return secondLevelMenu;
	}

	@Override
	public List<Map<String, String>> getThirdLevelMenu() {
		return thirdLevelMenu;
	}
	@SuppressWarnings("java:S3776")
	@Override
	public Map<String, Object> getDataRefrence() {
		ResourceResolver resourceResolver = null;
		logger.debug("Data Refrence URL   {}",dataRefrence);
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource resource = resourceResolver.getResource(dataRefrence);
			if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                String segment="";
				String pagePath="";
                if (segmentValue == null || segmentValue.isEmpty()) {
					pagePath=request.getPathInfo();
                    String segmentStr = pagePath.split("/")[5];
                    segment = segmentStr.contains(".html") ? segmentStr.substring(0, segmentStr.indexOf("."))
                            : segmentStr;
                }else {
					pagePath=segmentValue;
					String segmentStr = pagePath.split("/")[5];
					segment = segmentStr.contains(".html") ? segmentStr.substring(0, segmentStr.indexOf("."))
							: segmentStr;
                }
				logger.debug(" segment {}",segment);
				if (!headerCasingService.getDataCasing(dataRefrence, segment).isEmpty()) {
					return headerCasingService.getDataCasing(dataRefrence, segment);
				}
				Map<String, Object> headerMenuDataMap = headerMenuDetailsService.getHeaderCFData(dataRefrence,
						pagePath);
				headerCasingService.setDataCasing(dataRefrence, segment, headerMenuDataMap);
				logger.debug("segment Response{}",headerMenuDataMap);
				return headerMenuDataMap;
			} else {
				if (!headerCasingService.getHeaderMenuDataMap(dataRefrence).isEmpty()) {
					return headerCasingService.getHeaderMenuDataMap(dataRefrence);
				}

				Map<String, Object> headerMenuDataMap = headerMenuDetailsService.getContentFragmentData(dataRefrence,
						"");
				headerCasingService.setHeaderMenuDataMap(dataRefrence, headerMenuDataMap);
				logger.debug("segment Response{}",headerMenuDataMap);
				return headerMenuDataMap;
			}
		} catch (ResourceNotFoundException | UnsupportedOperationException e) {
			logger.error("Exception occurred: {}", e.getMessage(), e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return Collections.emptyMap();
	}
}