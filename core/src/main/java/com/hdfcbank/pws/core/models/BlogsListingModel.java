package com.hdfcbank.pws.core.models;

import com.google.gson.JsonArray;

import java.util.List;
import java.util.Map;

public interface BlogsListingModel {
    List<Map<String, Object>> getBlogsListingData();
}
