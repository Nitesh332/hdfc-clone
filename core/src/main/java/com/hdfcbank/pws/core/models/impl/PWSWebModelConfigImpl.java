package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.config.PWSWebConfig;
import com.hdfcbank.pws.core.models.PWSWebConfigModel;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;

@Model(adaptables = {Resource.class }, adapters = PWSWebConfigModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class PWSWebModelConfigImpl implements PWSWebConfigModel {
    @OSGiService
    PWSWebConfig pwsWebConfig;
    @Override
    public String getDomainURL() {
        return pwsWebConfig.getDomainURL();
    }
}
