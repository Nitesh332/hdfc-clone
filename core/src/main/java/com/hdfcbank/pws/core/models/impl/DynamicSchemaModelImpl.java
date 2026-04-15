package com.hdfcbank.pws.core.models.impl;

import javax.inject.Inject;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;

import com.hdfcbank.pws.core.models.DynamicSchemaModel;
import com.hdfcbank.pws.core.services.DynamicSchemaService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		DynamicSchemaModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class DynamicSchemaModelImpl implements DynamicSchemaModel {

	@Inject
	Resource resource;

	@Self
	SlingHttpServletRequest request;

	@OSGiService
	DynamicSchemaService schemaService;

	@Override
	public String getFinancialProductSchema() {
		String rootPath = resource.getPath();
		return schemaService.getFinancialProductSchemaData(rootPath, request);
	}

	@Override
	public String getBankAccountSchema() {
		return schemaService.getBankAccountSchemaData();
	}

	@Override
	public String getSiteNavigationSchema() {
		String rootPath = resource.getPath();
		return schemaService.getSiteNavigationData(rootPath, request);
	}

	@Override
	public String getLoanSchema() {
		String rootPath = resource.getPath();
		return schemaService.getLoanSchemaData(rootPath, request);
	}

	@Override
	public String getWebPageschema() {
		String rootPath = resource.getPath();
		return schemaService.getWebPageschemaData(rootPath, request);
	}
}
