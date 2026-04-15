package com.hdfcbank.pws.core.config;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = HeaderMenuConfigImpl.Config.class)
@Component(service = HeaderMenuConfig.class)
public class HeaderMenuConfigImpl implements HeaderMenuConfig {
	@ObjectClassDefinition(name = "HDFC Bank Header and Footer Configuration", description = "HDFC Bank Header and Footer Configuration")
	public @interface Config {
		@AttributeDefinition(name = "Header CF Folder Root Path", description = "Header CF Folder Root Path")
		String setHeaderRootPath();

		@AttributeDefinition(name = "Footer CF Folder Root Path", description = "Footer CF Folder Root Path")
		String setFooterRootPath();
		@AttributeDefinition(name = "Content Fragment Path", description = "Content Fragment Path")
		String[] setCfPath();
	}

	private String headerRootPath;
	private String footerRootPath;
	private String[] cfPath;

	@Activate
	@Modified
	private void activate(Config headerMenuConfig) {
		this.headerRootPath = headerMenuConfig.setHeaderRootPath();
		this.footerRootPath = headerMenuConfig.setFooterRootPath();
		this.cfPath=headerMenuConfig.setCfPath();
	}

	@Override
	public String getHeaderRootPath() {
		return headerRootPath;
	}

	@Override
	public String getFooterRootPath() {
		return footerRootPath;
	}

	@Override
	public JsonArray getCFPath() {
		 return new Gson().toJsonTree(this.cfPath).getAsJsonArray();
	}
}
