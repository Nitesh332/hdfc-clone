package com.housingdevelopmentfinancecorp.core.services;

import java.util.Collection;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;

import com.housingdevelopmentfinancecorp.core.config.GlobalCollection;

public interface CAConfigService {
	Collection<GlobalCollection> getConfigData(SlingHttpServletRequest request, Resource resource);
}