package com.hdfcbank.pws.core.models;

import javax.jcr.RepositoryException;
import java.util.List;
import java.util.Map;

public interface BlogsModel {
    List<Map<String, Object>> getBlogsResponse();

    Map<String , Object> getBlogsCfData();

    List<Map<String, Object>> getReletedData() throws RepositoryException;

    Map<String, Object>  getCategoryData();
    String getSchema();

}
