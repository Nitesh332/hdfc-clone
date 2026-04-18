package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.BetterMoneyChoiceModel;
import com.hdfcbank.pws.core.services.BetterMoneyChoiceService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.text.ParseException;
import java.util.List;
import java.util.Map;

@Model(adaptables = {SlingHttpServletRequest.class }, adapters = {BetterMoneyChoiceModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BetterMoneyChoiceModelImpl implements BetterMoneyChoiceModel {
    @ValueMapValue
    String betterMoneyRootPath;
    @OSGiService
    BetterMoneyChoiceService betterMoneyChoiceService;

    @Override
    public Map<String, List<Map<String, Object>>> getBetterMoneyChoice() throws ParseException {
        return betterMoneyChoiceService.getContentFragmentData(betterMoneyRootPath);
    }
}
