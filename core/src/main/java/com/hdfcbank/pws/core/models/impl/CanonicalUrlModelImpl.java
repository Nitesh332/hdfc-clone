package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.config.CanonicalUrlConfig;
import com.hdfcbank.pws.core.models.CanonicalUrlModel;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;

@Model(
        adaptables = Resource.class,
        adapters = CanonicalUrlModel.class,
        defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL
)
public class CanonicalUrlModelImpl implements CanonicalUrlModel {

    private final Logger log = LoggerFactory.getLogger(this.getClass());

    @OSGiService
    private CanonicalUrlConfig canonicalUrlConfig;

    private String canonicalUrl;
    private String domain;

    @PostConstruct
    protected void init() {
        if (canonicalUrlConfig != null) {
            this.canonicalUrl = canonicalUrlConfig.getCanonicalUrl();
            this.domain = canonicalUrlConfig.getDomain();

            log.info("Canonical url: {}", canonicalUrl);
        }
    }

    @Override
    public String getCanonicalUrl() {
        return canonicalUrl;
    }

    public String getDomain() {
        return domain;
    }

    public void setCanonicalUrl(String canonicalUrl) {
        this.canonicalUrl = canonicalUrl;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }
}
