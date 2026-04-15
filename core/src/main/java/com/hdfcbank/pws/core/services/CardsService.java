package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

import com.google.gson.JsonObject;

public interface CardsService {
	JsonObject getCardsCFData(String rootPath);

	JsonObject getCardsCFListingData(String cfRootPath);

	Map<String, List<Map<String, Object>>> getCardsCFDataForModel(String cfRootPath);

	Map<String, List<Map<String, Object>>> getCardsCFListingForModel(String cfRootPath);

	List<String> getPrimaryCardCategoryList();

	List<String> getSecondaryCardCategoryList();
	List<String> getBenefitList();

	Map<String, List<Map<String, Object>>> getPrimerCardsCategory(String cfRootPath);

	List<Map<String, Object>> getCategory(String cfRootPath);

    List<Map<String, Object>> getCategoryListing(String cfRootPath);
}
