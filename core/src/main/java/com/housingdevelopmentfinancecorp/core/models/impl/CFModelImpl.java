package com.housingdevelopmentfinancecorp.core.models.impl;
import com.housingdevelopmentfinancecorp.core.models.CFModel;
import com.housingdevelopmentfinancecorp.core.services.CfModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.util.List;
import java.util.Map;

@Model(adaptables = {SlingHttpServletRequest.class }, adapters = {CFModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class CFModelImpl implements CFModel {
    @ValueMapValue
    String cfRootPath;

    @OSGiService
    CfModelService cfModelService;
    @Override
    public Map<String, Object> getModelData() {
        return cfModelService.getCFData(cfRootPath);
    }
}
