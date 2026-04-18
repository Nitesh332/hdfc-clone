package com.housingdevelopmentfinancecorp.core.models;

import java.util.ArrayList;
import java.util.List;

public class CareerCurrentVaccanciesModel {

	private String altTitle;
	private String title;
	private String imageAltText;
	private String callToActionLink;
	private String callToActionText;
	private String description;
	private String altDescription;
	private List<String> jobProfiles;
	private String id;
	private String uploadDate;

	public String getUploadDate() {
		return uploadDate;
	}

	public void setUploadDate(String uploadDate) {
		this.uploadDate = uploadDate;
	}

	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}

	public List<String> getJobProfiles() {
		return new ArrayList<>(this.jobProfiles);
	}

	public void setJobProfiles(List<String> jobProfiles) {
		this.jobProfiles = new ArrayList<>(jobProfiles);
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

	public String getImageAltText() {
		return imageAltText;
	}

	public void setImageAltText(String imageAltText) {
		this.imageAltText = imageAltText;
	}

	public String getCallToActionLink() {
		return callToActionLink;
	}

	public void setCallToActionLink(String callToActionLink) {
		this.callToActionLink = callToActionLink;
	}

	public String getCallToActionText() {
		return callToActionText;
	}

	public void setCallToActionText(String callToActionText) {
		this.callToActionText = callToActionText;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getAltDescription() {
		return altDescription;
	}

	public void setAltDescription(String altDescription) {
		this.altDescription = altDescription;
	}
}
