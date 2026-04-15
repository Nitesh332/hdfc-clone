package com.hdfcbank.pws.core.models.impl;

import java.util.Collections;
import java.util.Map;
import java.util.Objects;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.NotificationModel;
import com.hdfcbank.pws.core.services.LanguageModelService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		NotificationModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class NotificationModelImpl implements NotificationModel {
	@ValueMapValue
	String notiDataRefrence;
	@OSGiService
	LanguageModelService languageModelService;

	@Override
	public Map<String, Object> getNotification() {
		if(Objects.isNull(notiDataRefrence)||notiDataRefrence.isEmpty()){
			return  Collections.emptyMap();
		}else {
			return languageModelService.getLanguageCFData(notiDataRefrence, "");
		}
	}
}
