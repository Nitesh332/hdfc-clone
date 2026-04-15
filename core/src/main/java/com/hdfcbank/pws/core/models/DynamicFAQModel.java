package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface DynamicFAQModel {
	List<Map<String, Object>> getMediaRoomPdf();

	List<Map<String, Object>> getFaqCategoryData();
}
