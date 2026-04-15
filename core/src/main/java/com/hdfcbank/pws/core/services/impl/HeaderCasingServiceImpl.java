package com.hdfcbank.pws.core.services.impl;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

import org.osgi.service.component.annotations.Component;

import com.hdfcbank.pws.core.services.HeaderCasingService;

@Component(service = HeaderCasingService.class, immediate = true)
public class HeaderCasingServiceImpl implements HeaderCasingService {

	Map<String, Map<String, Map<String, Object>>> headerCFInnerDataMap = new LinkedHashMap<>();
	Map<String, Map<String, Object>> headerCFFolderDataMap = new LinkedHashMap<>();
	Map<String, Map<String, Object>> footerCFFolderDataMap = new LinkedHashMap<>();

	@Override
	public Map<String, Object> getDataCasing(String dataRefrence, String segment) {
		if (headerCFInnerDataMap.containsKey(dataRefrence) && (headerCFInnerDataMap.get(dataRefrence).containsKey(segment))) {
				return headerCFInnerDataMap.get(dataRefrence).get(segment);

		}
		return Collections.emptyMap();
	}

	@Override
	public Map<String, Object> getHeaderMenuDataMap(String dataRefrence) {
		if (headerCFFolderDataMap.containsKey(dataRefrence)) {
			return headerCFFolderDataMap.get(dataRefrence);
		}
		return Collections.emptyMap();
	}

	@Override
	public Map<String, Object> getFooterCFCasingData(String dataRefrence) {
		if (footerCFFolderDataMap.containsKey(dataRefrence)) {
			return footerCFFolderDataMap.get(dataRefrence);
		}
		return Collections.emptyMap();
	}

	@Override
	public void setDataCasing(String dataRefrence, String segment, Map<String, Object> headerMenuDataMap) {
		if (headerCFInnerDataMap.containsKey(dataRefrence)) {
			headerCFInnerDataMap.get(dataRefrence).put(segment, headerMenuDataMap);
		} else {
			Map<String, Map<String, Object>> segmentData = new LinkedHashMap<>();
			segmentData.put(segment, headerMenuDataMap);
			headerCFInnerDataMap.put(dataRefrence, segmentData);
		}
	}

	@Override
	public void setHeaderMenuDataMap(String dataRefrence, Map<String, Object> headerMenuDataMap) {
		headerCFFolderDataMap.put(dataRefrence, headerMenuDataMap);
	}

	@Override
	public void setFooterCFCasingData(String dataRefrence, Map<String, Object> footerMenuDataMap) {
		footerCFFolderDataMap.put(dataRefrence, footerMenuDataMap);
	}

	@Override
	public void cashClearMethod() {
		headerCFInnerDataMap.clear();
		headerCFFolderDataMap.clear();
		footerCFFolderDataMap.clear();
	}
}
