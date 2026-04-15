package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import com.google.gson.Gson;
import com.google.gson.JsonArray;

@Designate(ocd = HDFCBankURLConfigImpl.Config.class)
@Component(service = HDFCBankURLConfig.class)
public class HDFCBankURLConfigImpl implements HDFCBankURLConfig {
    @ObjectClassDefinition(name = "HDFC Bank URL Configuration", description = "HDFC Bank URL Configuration")
    public @interface Config {
        @AttributeDefinition(name = "Inner Page Path", description = "Inner Page Path")
        String[] innerPagePath();

        @AttributeDefinition(name = "Disable Dynamic Media Domain for Image", description = "Disable Dynamic Media Domain for Image")
        boolean disableDMDomain() default false;
        @AttributeDefinition(name = "Domain Name for Image", description = "Domain Name for Image")
        String domainName();
        @AttributeDefinition(name = "Content Fragment Base URL", description = "Content Fragment Base URL")
        String cfBaseUrl()default "/content/dam/hdfcbankpws/in/en";
        @AttributeDefinition(name = "Content Base URL", description = "Content Base URL")
        String contentBaseUrl() default "/content/dam/hdfcbankpws/in/en";

        @AttributeDefinition(name = "PDF Base URL", description = "PDF Base URL")
        String pdfBaseUrl();
    }

    private String[] innerPagePath;

    boolean disableDMDomain;

    String dominName;
	private String contentFragmentBaseUrl;
	private String contentBaseUrl;

	private String pdfBaseUrl;

    @Activate
    @Modified
    private void activate(HDFCBankURLConfigImpl.Config hdfcBankURLConfig) {
        this.innerPagePath = hdfcBankURLConfig.innerPagePath();
        this.disableDMDomain = hdfcBankURLConfig.disableDMDomain();
        this.dominName=hdfcBankURLConfig.domainName();
		this.contentFragmentBaseUrl= hdfcBankURLConfig.cfBaseUrl();
		this.contentBaseUrl= hdfcBankURLConfig.contentBaseUrl();
		this.pdfBaseUrl= hdfcBankURLConfig.pdfBaseUrl();
    }

    @Override
    public JsonArray getInnerPagePath() {
        return new Gson().toJsonTree(innerPagePath).getAsJsonArray();
    }

    @Override
    public boolean getDisableDMDomain() {
        return disableDMDomain;
    }

    @Override
    public String getDomainName() {
        return dominName;
    }

	@Override
	public String hdfcDamBaseUrl() {
		return contentFragmentBaseUrl;
	}

	@Override
	public String contentBaseUrl() {
		return contentBaseUrl;
	}

	@Override
	public String pdfBaseUrl() {
		return pdfBaseUrl;
	}

}
