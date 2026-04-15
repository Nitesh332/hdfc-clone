package com.hdfcbank.pws.core.config;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;


@Designate(ocd = TriggerFlushConfigImpl.Config.class)
@Component(service = TriggerFlushConfig.class)
public class TriggerFlushConfigImpl implements TriggerFlushConfig {
    @ObjectClassDefinition(name = "HDFC Bank Trigger Flush Configuration", description = "HDFC Bank Trigger Flush Configuration")
    public @interface Config {
        @AttributeDefinition(name = "Flush Domain", description = "Flush Domain")
        String setFlushDomain();
        @AttributeDefinition(name = "AEM Cache Warmer Domain", description = "AEM Cache Warmer Domain")
        String setCacheWarmerDomain();
        @AttributeDefinition(name = "Create Page URL", description = "Create Page URL")
        String[] setRootPath();
    }

    private String setFlushDomain;
    private String[] setRootPath;
    private String cacheWarmerDomain;
    @Activate
    @Modified
    private void activate(TriggerFlushConfigImpl.Config triggerFlushConfig) {
      this.setFlushDomain=triggerFlushConfig.setFlushDomain();
      this.cacheWarmerDomain= triggerFlushConfig.setCacheWarmerDomain();
      this.setRootPath=triggerFlushConfig.setRootPath();
    }
    @Override
    public String getFlushDomain() {
        return setFlushDomain;
    }

    @Override
    public String getCacheWarmerDomain() {
        return cacheWarmerDomain;
    }

    @Override
    public JsonArray getRootPath() {
         return new Gson().toJsonTree(setRootPath).getAsJsonArray();
    }
}
