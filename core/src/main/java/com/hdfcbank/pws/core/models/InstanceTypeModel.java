package com.hdfcbank.pws.core.models;

import javax.inject.Inject;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.settings.SlingSettingsService;
@SuppressWarnings({"squid:S1874","java:S6813"})
@Model(adaptables = Resource.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class InstanceTypeModel {

	@Inject
	private SlingSettingsService slingSettingsService;

	public boolean isAuthor() {
		return slingSettingsService.getRunModes().contains("author");
	}

	public boolean isPublisher() {
		return slingSettingsService.getRunModes().contains("publish");
	}
}
