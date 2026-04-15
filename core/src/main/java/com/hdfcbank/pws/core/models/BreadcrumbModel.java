package com.hdfcbank.pws.core.models;

import java.util.Collection;

import com.adobe.cq.wcm.core.components.models.NavigationItem;

public interface BreadcrumbModel {
	String getData();

	Collection<NavigationItem> getItems();

	String getSchema();

	String getID();
}
