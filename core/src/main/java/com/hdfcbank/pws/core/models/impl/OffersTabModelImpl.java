package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.OffersTabModel;
import com.hdfcbank.pws.core.services.LanguageModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import java.util.Map;

@Model(adaptables = SlingHttpServletRequest.class, adapters = OffersTabModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class OffersTabModelImpl implements OffersTabModel {
  @ValueMapValue
  String dataRefrence;
  @OSGiService
  LanguageModelService languageModelService;

  @Override
  public Map<String, Object> getContentFragmentData() {
    return languageModelService.getLanguageCFData(dataRefrence , "");
  }
}