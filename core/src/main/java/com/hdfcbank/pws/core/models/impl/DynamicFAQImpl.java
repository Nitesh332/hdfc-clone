package com.hdfcbank.pws.core.models.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToSmallCase;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.DynamicFAQModel;
import com.hdfcbank.pws.core.services.DynamicFAQService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		DynamicFAQModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class DynamicFAQImpl implements DynamicFAQModel {
	@ValueMapValue
	String dataReferenceForPDFrow;
	@ValueMapValue
	String category;

	@ValueMapValue
	String subCategory;

	@OSGiService
	DynamicFAQService dynamicFAQService;

	@OSGiService
	HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	public List<Map<String, Object>> getMediaRoomPdf() {
		String mainPath = dataReferenceForPDFrow
				+ HdfcPwsConstants.FORWARD_SLASH
				+ ((category != null) ? (convertToSmallCase(category) + HdfcPwsConstants.FORWARD_SLASH) : "")
				+ ((subCategory != null) ? convertToSmallCase(subCategory) : "");
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return dynamicFAQService.getCFDynamicFAQData(hdfcBankURLConfig.hdfcDamBaseUrl()+mainPath);
		}
		return Collections.emptyList();
	}

	@Override
	public List<Map<String, Object>> getFaqCategoryData() {
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			return dynamicFAQService.getFAQCategoryDataModel(hdfcBankURLConfig.hdfcDamBaseUrl() + dataReferenceForPDFrow);
		}
		return Collections.emptyList();
	}

}
