package com.hdfcbank.pws.core.config;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = CanonicalUrlConfigImpl.Config.class)
@Component(service = CanonicalUrlConfig.class)
public class CanonicalUrlConfigImpl implements CanonicalUrlConfig{

    @ObjectClassDefinition(name = "HDFC Bank CanonicalUrl Configuration", description = "HDFC Bank CanonicalUrl Configuration")
    public @interface Config {

        @AttributeDefinition(name = "Enter Canonical URL", description = "Canonical URL")
        String canonicalUrl() default "https://www.hdfc.bank.in/";

        @AttributeDefinition(name = "Enter Domain", description = "Domain")
        String domain() default "https://www.hdfc.bank.in";
    }

    String canonicalUrl;
    String domain;

    @SuppressWarnings("java:S117")
    @Activate
    @Modified
    private void activate(CanonicalUrlConfigImpl.Config CanonicalUrlConfigImpl) {
        this.canonicalUrl=CanonicalUrlConfigImpl.canonicalUrl();
        this.domain=CanonicalUrlConfigImpl.domain();
    }

    @Override
    public String getCanonicalUrl() {
        return canonicalUrl;
    }

    @Override
    public String getDomain() {
        return domain;
    }
}
