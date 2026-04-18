package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = PWSWEBConfigImpl.Config.class)
@Component(service = PWSWebConfig.class)
public class PWSWEBConfigImpl implements PWSWebConfig {

    @ObjectClassDefinition(name = "HDFC Bank Configuration", description = "HDFC Bank Configuration")
    public @interface Config {
        @AttributeDefinition(name = "Domain URL", description = "Domain URL")
        String domainUrl();

        @AttributeDefinition(name = "Blogs Content Fragment URL", description = "Blogs Content Fragment URL")
        String blogsUrl();

        @AttributeDefinition(name = "BlogsListing GraphQL URL", description = "BlogsListing GraphQL URL")
        String blogListingURL();

        @AttributeDefinition(name = "Authorization Key GraphQL URL", description = "Authorization Key GraphQL URL")
        String authorizationKey();
    }

    String domainUrl;
    String blogsUrl;
    String blogListingURL;
    String authorizationKey;


    @Activate
    @Modified
    private void activate(Config pwsWebAPIConfig) {
        this.domainUrl = pwsWebAPIConfig.domainUrl();
        this.blogsUrl = pwsWebAPIConfig.blogsUrl();
        this.blogListingURL = pwsWebAPIConfig.blogListingURL();
        this.authorizationKey = pwsWebAPIConfig.authorizationKey();
    }

    @Override
    public String getDomainURL() {
        return domainUrl;
    }

    @Override
    public String getBlogCFURL() {
        return blogsUrl;
    }

    @Override
    public String getBlogListingURL() {
        return blogListingURL;
    }

    @Override
    public String getAuthorizationKey() {
        return authorizationKey;
    }
}
