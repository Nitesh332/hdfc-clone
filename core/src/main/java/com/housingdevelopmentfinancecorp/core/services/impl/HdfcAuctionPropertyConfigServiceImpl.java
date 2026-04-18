package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.HashMap;
import java.util.Map;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import com.housingdevelopmentfinancecorp.core.services.HdfcAuctionPropertyConfigService;

@Designate(ocd = HdfcAuctionPropertyConfigServiceImpl.Config.class)
@Component(service = HdfcAuctionPropertyConfigService.class, immediate = true)
public class HdfcAuctionPropertyConfigServiceImpl implements HdfcAuctionPropertyConfigService {
	private Map<String, String> hdfcConfigMap = new HashMap<>();

	@Override
	public Map<String, String> getHdfcAuctionPropertyConfig() {
		return hdfcConfigMap;
	}

	@ObjectClassDefinition(name = "HDFC - AuctionProperty Configurations")
	public static @interface Config {
		@AttributeDefinition(name = "AuctionProperty API URL", defaultValue = "")
		String auctionPropertyApiUrl();

		@AttributeDefinition(name = "AuctionProperty API Key", defaultValue = "")
		String auctionPropertyApiKey();
	}

	@Activate
	@Modified
	public void activate(HdfcAuctionPropertyConfigServiceImpl.Config config) {
		hdfcConfigMap.put("auctionPropertyKey", config.auctionPropertyApiKey());
		hdfcConfigMap.put("auctionPropertyUrl", config.auctionPropertyApiUrl());
	}
}
