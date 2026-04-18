package com.housingdevelopmentfinancecorp.core.models;

import java.util.Map;

public class InvestorRelationsModel {

	private String title;
	private String name;
	private String year;
	private String path;
	private String category;
	private Map<String, Object> categoriesMap;

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getYear() {
		return year;
	}

	public void setYear(String year) {
		this.year = year;
	}

	public String getPath() {
		return path;
	}

	public void setPath(String path) {
		this.path = path;
	}

	public Map<String, Object> getCategoriesMap() {
		return categoriesMap;
	}

	public void setCategoriesMap(Map<String, Object> categoriesMap) {
		this.categoriesMap = categoriesMap;
	}
}
