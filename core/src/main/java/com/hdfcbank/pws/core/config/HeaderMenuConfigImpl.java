package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = HeaderMenuConfigImpl.Config.class)
@Component(service = HeaderMenuConfig.class)
public class HeaderMenuConfigImpl implements HeaderMenuConfig{
    @ObjectClassDefinition(name = "HDFC Bank Header and Footer Configuration", description = "HDFC Bank Header and Footer Configuration")
    public @interface Config {
        @AttributeDefinition(name = "Header CF Folder Root Path", description = "Header CF Folder Root Path")
        String setHeaderRootPath();
        @AttributeDefinition(name = "Footer CF Folder Root Path", description = "Footer CF Folder Root Path")
        String setFooterRootPath();
    }
    private String headerRootPath;
    private String footerRootPath;
    @Activate
    @Modified
    private void activate(Config headerMenuConfig) {
        this.headerRootPath=headerMenuConfig.setHeaderRootPath();
        this.footerRootPath=headerMenuConfig.setFooterRootPath();
    }

    @Override
    public String getHeaderRootPath() {
        return headerRootPath;
    }

    @Override
    public String getFooterRootPath() {
        return footerRootPath;
    }
}
