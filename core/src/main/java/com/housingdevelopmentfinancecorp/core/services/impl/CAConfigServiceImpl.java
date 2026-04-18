package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.Collection;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.caconfig.ConfigurationBuilder;
import org.osgi.service.component.annotations.Component;

import com.housingdevelopmentfinancecorp.core.config.GlobalCollection;
import com.housingdevelopmentfinancecorp.core.services.CAConfigService;

@Component(service = CAConfigService.class, immediate = true)
public class CAConfigServiceImpl implements CAConfigService {

	@Override
	public Collection<GlobalCollection> getConfigData(SlingHttpServletRequest request, Resource resource) {
		ConfigurationBuilder configurationBuilder = resource.adaptTo(ConfigurationBuilder.class);
		return configurationBuilder.asCollection(GlobalCollection.class);
	}

}
