package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = HDFCBankBranchLocatorConfigImpl.Config.class)
@Component(service = HDFCBankBranchLocatorConfig.class)
public class HDFCBankBranchLocatorConfigImpl implements HDFCBankBranchLocatorConfig{


    @ObjectClassDefinition(name = "HDFC Bank Branch Locator Configuration", description = "HDFC Bank Branch Locator Configuration")
    public @interface Config {
        @AttributeDefinition(name = "Branch Locator Base URL", description = "Branch Locator Base URL")
        String branchLocatorBaseUrl() default "/content/hdfcbankpws/in/en/personal-banking/templates/drop-4/branch-locator/";
        @AttributeDefinition(name = "Content Fragment Base URL", description = "Content Fragment Base URL")
        String cfBaseUrl()default "/content/dam/hdfcbankpws/in/en/content-fragments/branch-locator";
        @AttributeDefinition(name = "Branch Locator Detail Page Template", description = "Branch Locator Detail Page Template")
        String branchLocatorDetailTemplate() default "/conf/hdfcbankpws/settings/wcm/templates/branch-locator-detail-template";
        @AttributeDefinition(name = "IFSC Branch Locator Template", description = "IFSC Branch Locator Template")
        String ifscBranchLocatorTemplate() default "/conf/hdfcbankpws/settings/wcm/templates/ifsc-branch-locator-template";
        @AttributeDefinition(name = "Empty Page Template", description = "Empty Page Template")
        String emptyPageTemplate() default "/conf/hdfcbankpws/settings/wcm/templates/empty-template";
    }
    String branchLocatorBaseUrl;
    String cfBaseUrl;
    String branchLocatorDetailTemplate;
    String ifscBranchLocatorTemplate;
    String emptyPageTemplate;

    @Activate
    @Modified
    private void activate(HDFCBankBranchLocatorConfigImpl.Config hdfcBankBranchLocatorConfigImpl) {
        this.branchLocatorBaseUrl = hdfcBankBranchLocatorConfigImpl.branchLocatorBaseUrl();
        this.cfBaseUrl= hdfcBankBranchLocatorConfigImpl.cfBaseUrl();
        this.branchLocatorDetailTemplate=hdfcBankBranchLocatorConfigImpl.branchLocatorDetailTemplate();
        this.ifscBranchLocatorTemplate=hdfcBankBranchLocatorConfigImpl.ifscBranchLocatorTemplate();
        this.emptyPageTemplate=hdfcBankBranchLocatorConfigImpl.emptyPageTemplate();
    }
    @Override
    public String getBranchLocatorBaseUrl() {
        return branchLocatorBaseUrl;
    }

    @Override
    public String getCFBaseUrl() {
        return cfBaseUrl;
    }

    @Override
    public String getBranchLocatorDetailTemplate() {
        return branchLocatorDetailTemplate;
    }

    @Override
    public String getIFSCBranchLocatorTemplate() {
        return ifscBranchLocatorTemplate;
    }

    @Override
    public String getEmptyPageTemplate() {
        return emptyPageTemplate;
    }
}
