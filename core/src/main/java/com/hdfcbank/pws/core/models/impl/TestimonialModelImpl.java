package com.hdfcbank.pws.core.models.impl;
import com.hdfcbank.pws.core.models.TestimonialModel;
import com.hdfcbank.pws.core.services.LanguageModelService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.util.List;
import java.util.Map;
@Model(adaptables = {SlingHttpServletRequest.class }, adapters = {TestimonialModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class TestimonialModelImpl implements TestimonialModel {
    @ValueMapValue
    String testimonialRootPath;

    @OSGiService
    LanguageModelService languageModelService;
    @Override
    public List<Map<String, Object>> getTestimonialData() {
        return languageModelService.getContentFragmentData(testimonialRootPath);
    }
}
