package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface CardsModel {
    Map<String, List<Map<String, Object>>> getCardsData();

    List<String> getPrimaryCardCategoryList();

    List<String> getSecondaryCardCategoryList();

    Map<String, List<Map<String, Object>>> getCategoryWiseData();

}
