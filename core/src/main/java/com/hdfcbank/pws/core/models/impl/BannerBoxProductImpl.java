package com.hdfcbank.pws.core.models.impl;

import java.util.*;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.BannerBoxProductModel;
import com.hdfcbank.pws.core.services.BannerBoxProductService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		BannerBoxProductModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BannerBoxProductImpl implements BannerBoxProductModel {
	@ValueMapValue
	String bannerBoxRootPath;

	@ValueMapValue
	String productListingRootPath;
	@OSGiService
	BannerBoxProductService betterMoneyChoiceService;
	@OSGiService
	HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	public List<Map<String, Object>> getBannerBoxProduct() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return betterMoneyChoiceService.getContentFragmentData(hdfcBankURLConfig.hdfcDamBaseUrl()+bannerBoxRootPath);
		}
		return Collections.emptyList();
	}

	@Override
	public Map<String, Object> getBannerBoxListingProduct() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return betterMoneyChoiceService.getProductListingCFData(hdfcBankURLConfig.hdfcDamBaseUrl()+productListingRootPath);
		}
		return Collections.emptyMap();
	}
}
