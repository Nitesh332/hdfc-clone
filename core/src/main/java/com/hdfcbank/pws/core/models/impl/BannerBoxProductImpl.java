package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.BannerBoxProductModel;
import com.hdfcbank.pws.core.services.BannerBoxProductService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import java.util.List;
import java.util.Map;
@Model(adaptables = {SlingHttpServletRequest.class }, adapters = {BannerBoxProductModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BannerBoxProductImpl implements BannerBoxProductModel {
    @ValueMapValue
    String bannerBoxRootPath;

    @ValueMapValue
    String productListingRootPath;
    @OSGiService
    BannerBoxProductService betterMoneyChoiceService;

    @Override
    public List<Map<String, Object>> getBannerBoxProduct() {
        return betterMoneyChoiceService.getContentFragmentData(bannerBoxRootPath);
    }

    @Override
    public Map<String, Object> getBannerBoxListingProduct() {
        return betterMoneyChoiceService.getProductListingCFData(productListingRootPath);
    }
}
