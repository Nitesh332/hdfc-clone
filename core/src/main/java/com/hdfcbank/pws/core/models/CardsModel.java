package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface CardsModel {
	Map<String, List<Map<String, Object>>> getCardsData();

	Map<String, List<Map<String, Object>>> getCardsDataByRefrence();

	List<String> getPrimaryCardCategoryList();

	List<String> getSecondaryCardCategoryList();

	List<String> getBenefitList();

	Map<String, List<Map<String, Object>>> getCategoryWiseData();

	List<Map<String, Object>> getCardsDataWithoutFilter();

}
