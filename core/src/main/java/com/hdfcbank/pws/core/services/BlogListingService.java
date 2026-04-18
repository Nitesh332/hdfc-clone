package com.hdfcbank.pws.core.services;
import java.util.List;
import java.util.Map;

public interface BlogListingService {
    List<Map<String, Object>> getCategory(List<String> category, List<String> subCategory, List<String> tags,
                                         List<String> type, String limitPerPage);
}
