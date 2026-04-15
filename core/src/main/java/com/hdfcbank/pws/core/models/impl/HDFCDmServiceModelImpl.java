package com.hdfcbank.pws.core.models.impl;

import javax.inject.Inject;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;

import com.hdfcbank.pws.core.models.HDFCDmServiceModel;
import com.hdfcbank.pws.core.services.HDFCDmService;

@Model(adaptables = { SlingHttpServletRequest.class, Resource.class }, adapters = {
		HDFCDmServiceModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HDFCDmServiceModelImpl implements HDFCDmServiceModel {

	@Inject
	private String imageURL;

	@Inject
	public String imageFormat;
	@Inject
	String deviceType;

	@Inject
	public String dmSize;

	@Self
	private SlingHttpServletRequest req;

	boolean isWCMDisabled;

	@OSGiService
	HDFCDmService hdfcDmService;

	@Override
	public String getDMURL() {
		return hdfcDmService.getURL(req, imageURL, false, imageFormat,deviceType);
	}
}