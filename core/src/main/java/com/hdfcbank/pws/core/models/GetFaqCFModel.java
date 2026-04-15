package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface GetFaqCFModel {
	List<Map<String, String>> getFaqList();

	String getSchema();
}
