package com.hdfcbank.pws.core.services;

import java.util.Map;

public interface HeaderCasingService {
	Map<String, Object> getDataCasing(String dataRefrence, String segment);

	Map<String, Object> getHeaderMenuDataMap(String dataRefrence);

	Map<String, Object> getFooterCFCasingData(String dataRefrence);

	void setDataCasing(String dataRefrence, String segment, Map<String, Object> headerMenuDataMap);

	void setHeaderMenuDataMap(String dataRefrence, Map<String, Object> headerMenuDataMap);

	void setFooterCFCasingData(String dataRefrence, Map<String, Object> footerMenuDataMap);

	void cashClearMethod();
}
