package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.LanguageSlingModel;
import com.hdfcbank.pws.core.services.LanguageModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import java.util.Map;

@Model(adaptables = {SlingHttpServletRequest.class }, adapters = {LanguageSlingModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class LanguageSlingModelImpl implements LanguageSlingModel {

    @Self
    SlingHttpServletRequest slingHttpServletRequest;

    @ValueMapValue
    @Default(values="/content/dam/hdfcbankpws/in/en/content-fragments/languages/language-list")
    String langDataRefrence;
    @OSGiService
    LanguageModelService languageModelService;
    @Override
    public Map<String, Object> getLanguageData() {

        return languageModelService.getLanguageCFData(langDataRefrence, slingHttpServletRequest.getPathInfo());
    }
}
