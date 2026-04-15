package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.config.HdfcMetaTagConfig;
import com.hdfcbank.pws.core.models.AdobeAnalyticSlingModel;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;

@Model(adaptables = Resource.class, adapters = AdobeAnalyticSlingModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AdobeAnalyticSlingModelImpl implements AdobeAnalyticSlingModel {

    @OSGiService
    HdfcMetaTagConfig hdfcMetaTagConfig;


    @Override
    public String getGoogleAnalyticsHead() {
        return hdfcMetaTagConfig.getGoogleAnalyticsHead();
    }
}
