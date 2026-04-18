package com.hdfcbank.pws.core.services.impl;

import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.Map;

@Component(service = ResourceHelper.class, immediate = true)
public class ResourceHelperImpl implements ResourceHelper {
    @Reference
    public
    ResourceResolverFactory resResolverFactory;
    private final Logger log = LoggerFactory.getLogger(this.getClass());

    @Override
    public ResourceResolver  getResourceResolver() {
        try {
            Map<String, Object> map = new HashMap<>();
            map.put(ResourceResolverFactory.SUBSERVICE, "subServiceName");
            return resResolverFactory.getServiceResourceResolver(map);
        } catch (LoginException e) {
           log.error("Resource Resolver Exception : {}",e.getMessage());
        }
        return null;
    }
}
