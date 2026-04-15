package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
@Designate(ocd = HDFCMetaTagConfigServiceImpl.Config.class)
@Component(service = HdfcMetaTagConfig.class)
public class HDFCMetaTagConfigServiceImpl implements HdfcMetaTagConfig{
    @ObjectClassDefinition(name = "HDFC - Configurations")
    public static @interface Config {
        @AttributeDefinition(name = "Google Analytics Head", description = "")
        public String googleAnalyticsHead() default "";
    }
    String googleAnalyticsHead;
    @Activate
    @Modified
    public void activate(Config config) {
      this.googleAnalyticsHead=config.googleAnalyticsHead();
    }
    @Override
    public String getGoogleAnalyticsHead() {
        return googleAnalyticsHead;
    }

}
