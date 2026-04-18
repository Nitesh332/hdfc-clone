package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.HashMap;
import java.util.Map;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.*;

import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;

@Designate(ocd = HdfcConfigServiceImpl.Config.class)
@Component(service = HdfcConfigService.class, immediate = true)
public class HdfcConfigServiceImpl implements HdfcConfigService {

	private Map<String, String> hdfcConfigMap = new HashMap<>();

	@Override
	public Map<String, String> getHdfcConfig() {
		return hdfcConfigMap;
	}

	@ObjectClassDefinition(name = "HDFC - Configurations")
	public static @interface Config {
		@AttributeDefinition(name = "API EndPoint", description = "Change the API EndPoint here if required")
		public String apiEndPoint() default "";

		@AttributeDefinition(name = "Google Analytic", description = "Change the Google Analytic here if required")
		public String googleAnalytic() default "";

		@AttributeDefinition(name = "Google Tag Manager", description = "Change the Google Tag Manager here if required")
		public String googleTagManager() default "";

		@AttributeDefinition(name = "Notify Visitor", description = "Change the Notify Visitor here if required")
		public String notifyVisitor() default "";

		@AttributeDefinition(name = "Chat Bot", description = "Change the Chat Bot here if required")
		public String chatBot() default "";

		@AttributeDefinition(name = "Adobe Target", description = "")
		public String adobeTarget() default "";

		@AttributeDefinition(name = "Adobe Analytic", description = "")
		public String adobeAnalytic() default "";

		@AttributeDefinition(name = "Google Analytics Head", description = "")
		public String googleAnalyticsHead() default "";

		@AttributeDefinition(name = "Google Analytics Body", description = "")
		public String googleAnalyticsBody() default "";

		@AttributeDefinition(name = "Sitemap Domain", required = false, type = AttributeType.STRING)
		public String siteMapDomain() default "";

		// Aws config
		@AttributeDefinition(name = "LMS Pushlead URL", defaultValue = "")
		public String lmsPushLeadUrl() default "";

		@AttributeDefinition(name = "LMS Pushlead Key", defaultValue = "")
		String lmsPushLeadKey();

		@AttributeDefinition(name = "Branch Locator URL", defaultValue = "")
		String branchLocatorUrl();

		@AttributeDefinition(name = "Request URL", defaultValue = "")
		String requestUrl();

		@AttributeDefinition(name = "Content", defaultValue = "")
		String contentData();

		@AttributeDefinition(name = "Web ClickToCall URL", defaultValue = "")
		String webClickToCallUrl();

		@AttributeDefinition(name = "Web ClickToCall Key", defaultValue = "")
		String webClickToCallKey();

		@AttributeDefinition(name = "User Passward", defaultValue = "")
		String userPassward();

		@AttributeDefinition(name = "Reference Type URL", defaultValue = "")
		String refTypeUrl();

		@AttributeDefinition(name = "Reference Type Key", defaultValue = "")
		String refTypeKey();

		@AttributeDefinition(name = "Requesting Host", defaultValue = "")
		String requestingHost();

		@AttributeDefinition(name = "Access Token", defaultValue = "")
		String accessToken();

		@AttributeDefinition(name = "Id", defaultValue = "",description = "LMS PORTAL API AUTHENTICATION")
		String id();

		@AttributeDefinition(name = "SMS URL", defaultValue = "")
		String smsUrl();

		@AttributeDefinition(name = "SMS Key", defaultValue = "")
		String smsKey();

		@AttributeDefinition(name = "SMS Cookie", defaultValue = "")
		String smsCookie();

		@AttributeDefinition(name = "Authentication Url", defaultValue = "")
		String authUrl();

		@AttributeDefinition(name = "Authentication Key", defaultValue = "")
		String authKey();

		@AttributeDefinition(name = "Source", defaultValue = "")
		String source();

		@AttributeDefinition(name = "Bearer Token", defaultValue = "")
		String bearerToken();

		@AttributeDefinition(name = "HttpClientTimeOut", defaultValue = "")
		String httpClientTimeOut();

		@AttributeDefinition(name = "SalesForce Authentication Username ", defaultValue = "")
		String salesForceAuthenticationUsername();

		@AttributeDefinition(name = "SalesForce Authentication Password", defaultValue = "")
		String salesForceAuthenticationPassword();

		@AttributeDefinition(name = "SalesForce Authentication Client Secret", defaultValue = "")
		String salesForceAuthenticationClientSecret();

		@AttributeDefinition(name = "SalesForceAuthentication ID", defaultValue = "")
		String salesForceAuthenticationId();

		@AttributeDefinition(name = "SalesForceAuthentication URL", defaultValue = "")
		String salesForceAuthenticationUrl();

		@AttributeDefinition(name = "SalesForceAuthentication Token", defaultValue = "")
		String salesForceAuthenticationToken();

		@AttributeDefinition(name = "SalesForceApi key", defaultValue = "")
		String salesForceAPIKey();

		@AttributeDefinition(name = "langAlt", defaultValue = "")
		String langAlt();

		@AttributeDefinition(name = "Drishti API Start Time in Hours", defaultValue = "")
		String apiStartTimeHrs();

		@AttributeDefinition(name = "Drishti API Start Time in  Minutes", defaultValue = "")
		String apiStartTimeMin();

		@AttributeDefinition(name = "Drishti API End Time in Hours", defaultValue = "")
		String apiEndTimeHrs();

		@AttributeDefinition(name = "Drishti API End Time in  Minutes", defaultValue = "")
		String apiEndTimeMin();

		@AttributeDefinition(name = "Drishti API End Time in Hours For Saturday", defaultValue = "")
		String apiEndTimeHrsForSaturday();

		@AttributeDefinition(name = "Drishti API End Time in  Minutes For Saturday", defaultValue = "")
		String apiEndTimeMinForSaturday();

		@AttributeDefinition(name = "Enable API Response Structure", description = "Enable API Response Structure")
		boolean enable_api_response_structure() default false;

	}

	@Activate
	@Modified
	public void activate(Config config) {
		hdfcConfigMap.put("apiEndPoint", config.apiEndPoint());
		hdfcConfigMap.put("adobeAnalytic", config.adobeAnalytic());
		hdfcConfigMap.put("adobeTarget", config.adobeTarget());
		hdfcConfigMap.put("googleTagManager", config.googleTagManager());
		hdfcConfigMap.put("notifyVisitor", config.notifyVisitor());
		hdfcConfigMap.put("chatBot", config.chatBot());
		hdfcConfigMap.put("googleAnalytic", config.googleAnalytic());
		hdfcConfigMap.put("googleAnalyticsHead", config.googleAnalyticsHead());
		hdfcConfigMap.put("googleAnalyticsBody", config.googleAnalyticsBody());
		hdfcConfigMap.put("siteMapDomain", config.siteMapDomain());
		hdfcConfigMap.put("lmsPushLeadUrl", config.lmsPushLeadUrl());
		hdfcConfigMap.put("lmsPushLeadKey", config.lmsPushLeadKey());
		hdfcConfigMap.put("branchLocatorUrl", config.branchLocatorUrl());
		hdfcConfigMap.put("requestUrl", config.requestUrl());
		hdfcConfigMap.put("contentData", config.contentData());
		hdfcConfigMap.put("webClickToCallUrl", config.webClickToCallUrl());
		hdfcConfigMap.put("webClickToCallKey", config.webClickToCallKey());
		hdfcConfigMap.put("userPassward", config.userPassward());
		hdfcConfigMap.put("refTypeUrl", config.refTypeUrl());
		hdfcConfigMap.put("refTypeKey", config.refTypeKey());
		hdfcConfigMap.put("requestingHost", config.requestingHost());
		hdfcConfigMap.put("accessToken", config.accessToken());
		hdfcConfigMap.put("id", config.id());
		hdfcConfigMap.put("smsUrl", config.smsUrl());
		hdfcConfigMap.put("smsKey", config.smsKey());
		hdfcConfigMap.put("smsCookie", config.smsCookie());
		hdfcConfigMap.put("authUrl", config.authUrl());
		hdfcConfigMap.put("authKey", config.authKey());
		hdfcConfigMap.put("source", config.source());
		hdfcConfigMap.put("bearerToken", config.bearerToken());
		hdfcConfigMap.put("httpClientTimeOut", config.httpClientTimeOut());
		hdfcConfigMap.put("salesForceAuthentication_username", config.salesForceAuthenticationUsername());
		hdfcConfigMap.put("salesForceAuthentication_password", config.salesForceAuthenticationPassword());
		hdfcConfigMap.put("salesForceAuthentication_client_secret", config.salesForceAuthenticationClientSecret());
		hdfcConfigMap.put("salesForceAuthentication_id", config.salesForceAuthenticationId());
		hdfcConfigMap.put("salesForceAuthenticationUrl", config.salesForceAuthenticationUrl());
		hdfcConfigMap.put("salesForceApikey", config.salesForceAPIKey());
		hdfcConfigMap.put("salesForceAuthenticationToken", config.salesForceAuthenticationToken());
		hdfcConfigMap.put("langAlt", config.langAlt());
		hdfcConfigMap.put("apiStartTimeHrs", config.apiStartTimeHrs());
		hdfcConfigMap.put("apiStartTimeMin", config.apiStartTimeMin());
		hdfcConfigMap.put("apiEndTimeHrs", config.apiEndTimeHrs());
		hdfcConfigMap.put("apiEndTimeMin", config.apiEndTimeMin());
		hdfcConfigMap.put("apiEndTimeHrsForSaturday", config.apiEndTimeHrsForSaturday());
		hdfcConfigMap.put("apiEndTimeMinForSaturday", config.apiEndTimeMinForSaturday());
		hdfcConfigMap.put("enableAPIResponseStructure", String.valueOf(config.enable_api_response_structure()));
	}
	@Override
	public String enabledAPIResponseType() {
		return this.hdfcConfigMap.get("enableAPIResponseStructure");
	}

}