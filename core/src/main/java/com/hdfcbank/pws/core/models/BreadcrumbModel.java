package com.hdfcbank.pws.core.models;

import com.adobe.cq.wcm.core.components.models.NavigationItem;

import java.util.Collection;

public interface BreadcrumbModel {
    String getData();
    Collection<NavigationItem> getItems();
    String getSchema();
    String getID();
}
