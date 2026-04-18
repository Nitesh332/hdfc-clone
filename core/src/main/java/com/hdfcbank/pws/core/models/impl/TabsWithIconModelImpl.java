package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.models.TabsWithIconModel;
import com.hdfcbank.pws.core.services.CalculatorService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;

import javax.inject.Inject;
import javax.jcr.RepositoryException;
import java.util.List;
import java.util.Map;

@Model(adaptables = SlingHttpServletRequest.class,adapters = TabsWithIconModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class TabsWithIconModelImpl implements TabsWithIconModel {
    @Inject
    String rootPath;
    @OSGiService
    CalculatorService calculatorService;

    @Override
    public Map<String, List<String>> getContentFragmentData() throws RepositoryException {
        return calculatorService.storeCSVDataContentFragment(rootPath);
    }
}
