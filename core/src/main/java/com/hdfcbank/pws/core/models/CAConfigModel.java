package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

import org.apache.sling.api.resource.Resource;

public interface CAConfigModel {
	List<Map<String, Object>> getCAProperties();

	Resource getCAResource();

	List<Map<String, Object>> getCAPageProperties();

	List<Map<String, Object>> getCACurrentStyle();

	List<Map<String, Object>> getCAInheritedPageProperties();
}
