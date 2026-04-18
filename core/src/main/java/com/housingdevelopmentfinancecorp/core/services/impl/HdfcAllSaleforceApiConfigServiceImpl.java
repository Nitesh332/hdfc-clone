package com.housingdevelopmentfinancecorp.core.services.impl;

import com.housingdevelopmentfinancecorp.core.services.HdfcAllSaleforceApiConfigService;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import java.util.HashMap;
import java.util.Map;
@Designate(ocd = HdfcAllSaleforceApiConfigServiceImpl.Config.class)
@Component(service = HdfcAllSaleforceApiConfigService.class, immediate = true)
public class HdfcAllSaleforceApiConfigServiceImpl implements HdfcAllSaleforceApiConfigService {
	private  Map<String, String> hdfcConfig = new HashMap<>();

	@Override
	public Map<String, String> getHdfcAllSaleforceApiConfig() {
		return hdfcConfig;
	}
	@ObjectClassDefinition(name = "HDFC Ltd AllSaleforceApi Configurations")
	public  @interface Config {

		@AttributeDefinition(name = "OAuth URL", defaultValue ="")
		String allSaleforceApiAuthUrl();
		@AttributeDefinition(name = "OAuth X-APIkey", defaultValue ="")
		String allSaleforceApiAuthKey();

		@AttributeDefinition(name = "Lead API URL", defaultValue ="")
		String allSaleforceApiUrl();

		@AttributeDefinition(name = "Lead API  X-APIkey", defaultValue ="")
		String allSaleforceApiKey();

		@AttributeDefinition(name = "Query RecordTypeId", defaultValue ="")
		String queryRecordTypeId();

		@AttributeDefinition(name = "Request RecordTypeId", defaultValue ="")
		String requestRecordTypeId();

		@AttributeDefinition(name = "Enable MissCall Data Store in Database", description = "Enable MissCall Data Store in Database", type = AttributeType.BOOLEAN)
		String enabled() default "false";

	}
	@Activate
	@Modified
	public void activate(HdfcAllSaleforceApiConfigServiceImpl.Config config) {
		hdfcConfig.put("AllSaleforceApiAuthUrl", config.allSaleforceApiAuthUrl());
		hdfcConfig.put("AllSaleforceApiUrl", config.allSaleforceApiUrl());
		hdfcConfig.put("authenticationKey", config.allSaleforceApiAuthKey());
		hdfcConfig.put("authKey", config.allSaleforceApiKey());
		hdfcConfig.put("queryRecordTypeId", config.queryRecordTypeId());
		hdfcConfig.put("requestRecordTypeId", config.requestRecordTypeId());
		hdfcConfig.put("enableMissCall",config.enabled());

	}
}
