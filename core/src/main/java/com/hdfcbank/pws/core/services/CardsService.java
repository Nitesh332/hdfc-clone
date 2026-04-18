package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;
import java.util.List;
import java.util.Map;

public interface CardsService {
    JsonObject getCardsCFData(String rootPath);
    Map<String,List<Map<String,Object>>> getCardsCFDataForModel(String cfRootPath);
    List<String> getPrimaryCardCategoryList();

    List<String> getSecondaryCardCategoryList();

    Map<String, List<Map<String, Object>>> getPrimerCardsCategory(String cfRootPath);
}
