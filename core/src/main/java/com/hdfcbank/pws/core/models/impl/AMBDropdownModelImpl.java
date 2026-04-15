package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.AMBDropdownModel;
import com.hdfcbank.pws.core.services.LanguageModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import java.util.Collections;
import java.util.Map;
import java.util.Objects;
@Model(adaptables = Resource.class, adapters = AMBDropdownModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AMBDropdownModelImpl implements AMBDropdownModel {
    @Self
    SlingHttpServletRequest slingHttpServletRequest;

    @ValueMapValue
    String dropdownPath;
    @OSGiService
    LanguageModelService languageModelService;
    @Override
    public Map<String, Object> getAMBDropdownData() {
        if(Objects.isNull(dropdownPath)||dropdownPath.isEmpty()){
            return Collections.emptyMap();
        }else {
            return languageModelService.getLanguageCFData(dropdownPath,"");
        }
    }
}
