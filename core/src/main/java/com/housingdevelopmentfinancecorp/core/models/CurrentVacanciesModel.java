package com.housingdevelopmentfinancecorp.core.models;

public class CurrentVacanciesModel {

	private String altTitle;
	private String title;
	private String description;
	private String jobProfiles;
	private String imageAltText;

	public String getImageAltText() {
		return imageAltText;
	}

	public void setImageAltText(String imageAltText) {
		this.imageAltText = imageAltText;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getJobProfiles() {
		return jobProfiles;
	}

	public void setJobProfiles(String jobProfiles) {
		this.jobProfiles = jobProfiles;
	}

	public String getAltTitle() {
		return altTitle;
	}

	public void setAltTitle(String altTitle) {
		this.altTitle = altTitle;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}
}
