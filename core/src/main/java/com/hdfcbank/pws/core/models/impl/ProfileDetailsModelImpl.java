package com.hdfcbank.pws.core.models.impl;

import java.util.Map;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.ProfileDetailsModel;
import com.hdfcbank.pws.core.services.LanguageModelService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		ProfileDetailsModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ProfileDetailsModelImpl implements ProfileDetailsModel {
	@ValueMapValue
	String profileDetailsPath;
	@OSGiService
	LanguageModelService languageModelService;

	@Override
	public Map<String, Object> getProfileDetailsData() {
		return languageModelService.getLanguageCFData(profileDetailsPath, "");
	}
}
