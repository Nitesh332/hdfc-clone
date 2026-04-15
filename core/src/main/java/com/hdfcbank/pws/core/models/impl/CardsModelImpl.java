package com.hdfcbank.pws.core.models.impl;

import java.util.*;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import com.hdfcbank.pws.core.models.CardsModel;
import com.hdfcbank.pws.core.services.CardsService;

@Model(adaptables = Resource.class, adapters = CardsModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CardsModelImpl implements CardsModel {
	@ValueMapValue
	String dataRefrence;

	@OSGiService
	CardsService cardsModel;

	@OSGiService
	HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	public Map<String, List<Map<String, Object>>> getCardsData() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return cardsModel.getCardsCFDataForModel(hdfcBankURLConfig.hdfcDamBaseUrl()+dataRefrence);
		}
		return Collections.emptyMap();
	}

	@Override
	public Map<String, List<Map<String, Object>>> getCardsDataByRefrence() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return cardsModel.getCardsCFListingForModel(hdfcBankURLConfig.hdfcDamBaseUrl()+dataRefrence);
		}
		return Collections.emptyMap();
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
	public List<String> getBenefitList() {
		return cardsModel.getBenefitList();
	}

	@SuppressWarnings("java:S4144")
	@Override
	public Map<String, List<Map<String, Object>>> getCategoryWiseData() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return cardsModel.getCardsCFListingForModel(hdfcBankURLConfig.hdfcDamBaseUrl()+dataRefrence);
		}
		return Collections.emptyMap();
	}

	@Override
	public List<Map<String, Object>> getCardsDataWithoutFilter() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return cardsModel.getCategoryListing(hdfcBankURLConfig.hdfcDamBaseUrl()+dataRefrence);
		}
		return Collections.emptyList();
	}
}
