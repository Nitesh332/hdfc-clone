package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

public interface BlogsService {
    List<Map<String, Object>> getBlogsFolderData(String rootPath,List<String> category,List<String> subCategory,List<String> type,List<String> tags);
    List<Map<String, Object>> getBlogsCFData(String rootPath);

    List<Map<String, Object>> getReletedCFData(List<String> rootPath);
    Map<String, Object>  getCategory(String cqTagPath);
}
