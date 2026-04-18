package com.housingdevelopmentfinancecorp.core.models;

import java.util.ArrayList;
import java.util.List;

/**
 * @author Naresh.Gounder
 *
 */
public class HeaderMenuModel {

	private String listTitle;
	private String iconPath;
	private String listTitleLink;
	private String linkForTheImage;
	private String target;
	private List<String> listItems;
	private String iconAltText;
	private String listColumns;
	private List<String> secondaryMenuItem;
	private String cfType;
	private String fragOrder;
	private String targetTab;

	public String getTargetTab() {
		return targetTab;
	}

	public void setTargetTab(String targetTab) {
		this.targetTab = targetTab;
	}

	public String getCfType() {
		return cfType;
	}

	public void setCfType(String cfType) {
		this.cfType = cfType;
	}

	public String getFragOrder() {
		return fragOrder;
	}

	public void setFragOrder(String fragOrder) {
		this.fragOrder = fragOrder;
	}
	public String getListTitle() {
		return listTitle;
	}

	public void setListTitle(String listTitle) {
		this.listTitle = listTitle;
	}

	public String getTarget() {
		return target;
	}

	public void setTarget(String target) {
		this.target = target;
	}
	public String getLinkForTheImage() {
		return linkForTheImage;
	}

	public void setLinkForTheImage(String linkForTheImage) {
		this.linkForTheImage = linkForTheImage;
	}

	public String getIconPath() {
		return iconPath;
	}

	public void setIconPath(String iconPath) {
		this.iconPath = iconPath;
	}

	public String getListTitleLink() {
		return listTitleLink;
	}

	public void setListTitleLink(String listTitleLink) {
		this.listTitleLink = listTitleLink;
	}

	public List<String> getListItems() {
		return new ArrayList<>(this.listItems);
	}

	public void setListItems(List<String> listItems) {
		this.listItems = new ArrayList<>(listItems);
	}

	public String getIconAltText() {
		return iconAltText;
	}

	public List<String> getSecondaryMenuItem() {
		return new ArrayList<>(this.secondaryMenuItem);
	}

	public void setSecondaryMenuItem(List<String> secondaryMenuItem) {
		this.secondaryMenuItem = new ArrayList<>(secondaryMenuItem);
	}

	public void setIconAltText(String iconAltText) {
		this.iconAltText = iconAltText;
	}

	public String getListColumns() {
		return listColumns;
	}

	public void setListColumns(String listColumns) {
		this.listColumns = listColumns;
	}

}
