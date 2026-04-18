package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;

import java.util.List;
import java.util.Map;

public interface BannerBoxProductService {
    List<Map<String, Object>> getContentFragmentData(String cfRootPath);
    Map<String, Object> getProductListingCFData(String cfRootPath);
    JsonObject getCFData(String cfRootPath);
    JsonObject getBannerBoxCfProductListingData(String cfRootPath);
}
