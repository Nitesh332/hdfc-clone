package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.CardsModel;

import com.hdfcbank.pws.core.services.CardsService;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.util.List;
import java.util.Map;

@Model(adaptables = Resource.class, adapters = CardsModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CardsModelImpl implements CardsModel {
    @ValueMapValue
    String dataRefrence;
    @OSGiService
    CardsService cardsModel;


    @Override
    public  Map<String, List<Map<String, Object>>> getCardsData() {
        return cardsModel.getCardsCFDataForModel(dataRefrence);
    }

    @Override
    public List<String> getPrimaryCardCategoryList() {
        return cardsModel.getPrimaryCardCategoryList();
    }

    @Override
    public List<String> getSecondaryCardCategoryList() {
        return cardsModel.getSecondaryCardCategoryList();
    }

    @Override
    public Map<String, List<Map<String, Object>>> getCategoryWiseData() {
        return cardsModel.getPrimerCardsCategory(dataRefrence);
    }
}
