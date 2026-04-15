package com.hdfcbank.pws.core.models.impl;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.EmployeeStoriesModel;
import com.hdfcbank.pws.core.services.LanguageModelService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		EmployeeStoriesModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class EmployeeStoriesModelImpl implements EmployeeStoriesModel {
	@Self
	SlingHttpServletRequest slingHttpServletRequest;

	@ValueMapValue
	String employeeDataRefrence;
	@OSGiService
	LanguageModelService languageModelService;

	@Override
	public List<Object> getEmployeesStories() {
		List<Map<String, String>> dataList = (List<Map<String, String>>) languageModelService
				.getLanguageCFData(employeeDataRefrence, slingHttpServletRequest.getPathInfo()).get("innerData");
		List<Object> transformedList = new ArrayList<>();
		for (int index = 0; index < dataList.size(); index++) {
			Map<String, String> currentMap = dataList.get(index);
			if (index % 3 == 2) {
				continue;
			}
			if (index % 3 == 0) {
				transformedList.add(currentMap);
			} else {
				Map<String, List<Map<String, String>>> innerDataMap = new HashMap<>();
				List<Map<String, String>> innerDataList = new ArrayList<>();
				innerDataList.add(currentMap);
				if (index + 1 < dataList.size()) {
					innerDataList.add(dataList.get(index + 1));
				}
				innerDataMap.put("innerData", innerDataList);
				transformedList.add(innerDataMap);
			}
		}
		return transformedList;
	}
}
