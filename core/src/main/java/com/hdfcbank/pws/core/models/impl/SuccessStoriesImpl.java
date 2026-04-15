package com.hdfcbank.pws.core.models.impl;

import java.util.Map;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.SuccessStories;
import com.hdfcbank.pws.core.services.LanguageModelService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		SuccessStories.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class SuccessStoriesImpl implements SuccessStories {
	@ValueMapValue
	String cfRootPath;
	@OSGiService
	LanguageModelService languageModelService;

	@Override
	public Map<String, Object> getSuccessStoriesData() {
		return languageModelService.getLanguageCFData(cfRootPath, "");
	}
}
