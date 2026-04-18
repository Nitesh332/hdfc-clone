package com.hdfcbank.pws.core.models.impl;
import com.hdfcbank.pws.core.models.AwardsSlingModel;
import com.hdfcbank.pws.core.services.AwardsService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.util.Map;
@Model(adaptables = {SlingHttpServletRequest.class }, adapters = {AwardsSlingModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AwardsSlingModelImpl implements AwardsSlingModel {
    @ValueMapValue
    String cfRootPath;
    @OSGiService
    AwardsService awardsService;
    @Override
    public Map<String, Object> getAwardsData() {
        return awardsService.getAwardsCFData(cfRootPath);
    }
}
