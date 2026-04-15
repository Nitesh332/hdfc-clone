package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface NewsPDFRowModel {
	Map<String, Object> getContentFragmentData();

	List<Map<String, Object>> getCFFolderData();

	List<Map<String, Object>> getMediaRoomPdf();

	List<Map<String, Object>> getMediaPdfBox();

	Map<String, Object> getInvestorPdf();

	List<Map<String, String>> getfoldersList();

	String getYearList();

	String getId();

}
