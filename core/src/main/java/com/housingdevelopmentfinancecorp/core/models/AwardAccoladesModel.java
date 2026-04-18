package com.housingdevelopmentfinancecorp.core.models;

import java.util.ArrayList;
import java.util.List;

public class AwardAccoladesModel {

	private String awardTitle;
	private String year;
	private String imagePath;
	private String description;
	private String uploadDate;
	private List<String> extraImagesPaths;

	public List<String> getExtraImagesPaths() {
		return new ArrayList<>(this.extraImagesPaths);
	}

	public void setExtraImagesPaths(List<String> extraImagesPaths) {
		this.extraImagesPaths = new ArrayList<>(extraImagesPaths);
	}

	public String getAwardTitle() {
		return awardTitle;
	}

	public void setAwardTitle(String awardTitle) {
		this.awardTitle = awardTitle;
	}

	public String getYear() {
		return year;
	}

	public void setYear(String year) {
		this.year = year;
	}

	public String getImagePath() {
		return imagePath;
	}

	public void setImagePath(String imagePath) {
		this.imagePath = imagePath;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getUploadDate() {
		return uploadDate;
	}

	public void setUploadDate(String uploadDate) {
		this.uploadDate = uploadDate;
	}

}
