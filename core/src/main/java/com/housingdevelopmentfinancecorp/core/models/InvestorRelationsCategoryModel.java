package com.housingdevelopmentfinancecorp.core.models;

import java.util.Date;
import java.util.Map;

public class InvestorRelationsCategoryModel {

	private String name;
	private String category;
	private String path;
	private String title;
	private String pdfPath;
	private String pdfType;
	private String pdfPathAlt;
	private Date date;
	private String folderName;
	private String pdfTitle;
	private String uploadDate;
	private String ctaText;
	private String ctaLink;
	private String folderTitle;
	private Map<String, String> level;

	public String getFolderTitle() {
		return folderTitle;
	}

	public void setFolderTitle(String folderTitle) {
		this.folderTitle = folderTitle;
	}

	public String getCtaText() {
		return ctaText;
	}

	public void setCtaText(String ctaText) {
		this.ctaText = ctaText;
	}

	public String getCtaLink() {
		return ctaLink;
	}

	public void setCtaLink(String ctaLink) {
		this.ctaLink = ctaLink;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getPath() {
		return path;
	}

	public Map<String, String> getLevel() {
		return level;
	}

	public void setLevel(Map<String, String> level) {
		this.level = level;
	}

	public void setPath(String path) {
		this.path = path;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getPdfPath() {
		return pdfPath;
	}

	public void setPdfPath(String pdfPath) {
		this.pdfPath = pdfPath;
	}

	public String getPdfType() {
		return pdfType;
	}

	public void setPdfType(String pdfType) {
		this.pdfType = pdfType;
	}

	public String getPdfPathAlt() {
		return pdfPathAlt;
	}

	public void setPdfPathAlt(String pdfPathAlt) {
		this.pdfPathAlt = pdfPathAlt;
	}

	public Date getDate() {
		return (Date) date.clone();
	}

	public void setDate(Date date) {
		this.date = (Date) date.clone();
	}

	public String getFolderName() {
		return folderName;
	}

	public void setFolderName(String folderName) {
		this.folderName = folderName;
	}

	public String getUploadDate() {
		return uploadDate;
	}

	public void setUploadDate(String uploadDate) {
		this.uploadDate = uploadDate;
	}

	public String getPdfTitle() {
		return pdfTitle;
	}

	public void setPdfTitle(String pdfTitle) {
		this.pdfTitle = pdfTitle;
	}
}
