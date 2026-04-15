package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import com.google.gson.Gson;
import com.google.gson.JsonArray;

@Designate(ocd = MoxVedaConfigImpl.Config.class)
@Component(service = MoxVedaConfig.class)
public class MoxVedaConfigImpl implements MoxVedaConfig {

	@ObjectClassDefinition(name = "HDFC Bank Page Publish API Configuration", description = "HDFC Bank Page Publish API Configuration")
	public @interface Config {
		@AttributeDefinition(name = "Enable Event", description = "True, if Process9 API is enable", type = AttributeType.BOOLEAN)
		boolean enabled() default false;

		@AttributeDefinition(name = "Enable Process Nine Domain Path", description = "True, If Process Nine Domain is Enable", type = AttributeType.BOOLEAN)
		boolean enabledProcessNinePath();

		@AttributeDefinition(name = "Home Page Root Path", description = "Home Page Root Path")
		String homePagePath() default "/content/hdfcbankpws/in/en/personal-banking";

		@AttributeDefinition(name = "Site Root Path", description = "Site Root Path")
		String siteRootPath() default "/content/hdfcbankpws/in/en";

		@AttributeDefinition(name = "PWS Domain URL", description = "PWS Domain URL")
		String hdfcPWSDomainUrl();

		@AttributeDefinition(name = "Mox Veda Domain URL", description = "Mox Veda Domain URL")
		String moxVedaDomainUrl();

		@AttributeDefinition(name = "API Method", description = "API Method")
		String apiMethod();

		@AttributeDefinition(name = "HDFC PWS API URL", description = "HDFC PWS API URL")
		String notificationAPIURL();

		@AttributeDefinition(name = "HDFC PWS Auth Header Key", description = "HDFC PWS Auth Header Key")
		String notificationHeader();

		@AttributeDefinition(name = "HDFC PWS Auth Header Value", description = "HDFC PWS Auth Header Value")
		String notificationAuthenticationKey();

		@AttributeDefinition(name = "Process 9 API URL", description = "Process 9 API URL")
		String processNineAPIURL();

		@AttributeDefinition(name = "Process 9 Auth Header Key", description = "Process 9 Auth Header Key")
		String processNineHeader();

		@AttributeDefinition(name = "Process 9 Auth Header Value", description = "Process 9 Auth Header Value")
		String processNineAuthenticationKey();

		@AttributeDefinition(name = "Languages", description = "Languages")
		String[] languages();

		@AttributeDefinition(name = "Retry Attempt Count", description = "Retry Attempt Count")
		String count();

		@AttributeDefinition(name = "Store Data In Node", description = "Store Data In Node")
		String apiPath();

		@AttributeDefinition(name = "Size Of SET", description = "Size Of SET")
		String set();

		@AttributeDefinition(name = "Delay", description = "Delay")
		String delay();

	}

	private String notificationAPIURL;
	private String notificationAuthenticationKey;

	private boolean enabledProcessNinePath;
	private String notificationHeader;
	private String processNineAPIURL;
	private String processNineAuthenticationHeaderValue;
	private String processNineAuthenticationHeaderKey;
	private String hdfcPWSDomainUrl;
	private String moxVedaDomainUrl;
	private String apiMethod;

	private String homePagePath;
	private String[] languages;
	private boolean enabledEvent;
	private String siteRootPath;
	private String count;

	private String apiPath;
	private String set;
	private String delay;

	@Activate
	@Modified
	private void activate(Config moxVedaAPIConfig) {
		this.notificationAPIURL = moxVedaAPIConfig.notificationAPIURL();
		this.notificationAuthenticationKey = moxVedaAPIConfig.notificationAuthenticationKey();
		this.enabledProcessNinePath = moxVedaAPIConfig.enabledProcessNinePath();
		this.notificationHeader = moxVedaAPIConfig.notificationHeader();
		this.processNineAPIURL = moxVedaAPIConfig.processNineAPIURL();
		this.processNineAuthenticationHeaderValue = moxVedaAPIConfig.processNineAuthenticationKey();
		this.processNineAuthenticationHeaderKey = moxVedaAPIConfig.processNineHeader();
		this.hdfcPWSDomainUrl = moxVedaAPIConfig.hdfcPWSDomainUrl();
		this.moxVedaDomainUrl = moxVedaAPIConfig.moxVedaDomainUrl();
		this.apiMethod = moxVedaAPIConfig.apiMethod();
		this.languages = moxVedaAPIConfig.languages();
		this.enabledEvent = moxVedaAPIConfig.enabled();
		this.homePagePath = moxVedaAPIConfig.homePagePath();
		this.count = moxVedaAPIConfig.count();
		this.siteRootPath = moxVedaAPIConfig.siteRootPath();
		this.apiPath = moxVedaAPIConfig.apiPath();
		this.set = moxVedaAPIConfig.set();
		this.delay = moxVedaAPIConfig.delay();

	}

	@Override
	public String getAPIURL() {
		return this.notificationAPIURL;
	}

	@Override
	public String getAuthHeaderValue() {
		return this.notificationAuthenticationKey;
	}

	@Override
	public String getAuthHeaderKey() {
		return this.notificationHeader;
	}

	@Override
	public String getHdfcPWSDomainURL() {
		return this.hdfcPWSDomainUrl;
	}

	@Override
	public String getMoxVedaDomainURL() {
		return this.moxVedaDomainUrl;
	}

	@Override
	public String getAPIMethod() {
		return this.apiMethod;
	}

	@Override
	public JsonArray getLanguages() {
		return new Gson().toJsonTree(this.languages).getAsJsonArray();
	}

	@Override
	public boolean isEnabledEvent() {
		return this.enabledEvent;
	}

	@Override
	public String getHomePagePath() {
		return this.homePagePath;
	}

	@Override
	public String getCount() {
		return this.count;
	}

	@Override
	public String getSiteRootPath() {
		return this.siteRootPath;
	}

	@Override
	public String apiPath() {
		return this.apiPath;
	}

	@Override
	public String getSet() {
		return this.set;
	}

	@Override
	public boolean getEnabledProcessNinePath() {
		return this.enabledProcessNinePath;
	}

	@Override
	public String getDelay() {
		return this.delay;
	}

	@Override
	public String getProcessNineAPIURL() {
		return this.processNineAPIURL;
	}

	@Override
	public String getProcessNineAuthenticationHeaderKey() {
		return this.processNineAuthenticationHeaderKey;
	}

	@Override
	public String getProcessNineAuthenticationHeaderValue() {
		return this.processNineAuthenticationHeaderValue;
	}

}
