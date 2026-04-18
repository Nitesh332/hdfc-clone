package com.housingdevelopmentfinancecorp.core.models.encdecmodel;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.deser.std.StdDeserializer;
import com.fasterxml.jackson.databind.introspect.Annotated;
import com.fasterxml.jackson.databind.introspect.NopAnnotationIntrospector;
import com.housingdevelopmentfinancecorp.core.config.DBEncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import org.osgi.framework.Bundle;
import org.osgi.framework.BundleContext;
import org.osgi.framework.FrameworkUtil;
import org.osgi.framework.ServiceReference;
import org.osgi.service.component.annotations.Reference;

import java.io.IOException;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;


@Retention(RetentionPolicy.RUNTIME)
public @interface  EncryptData {
    class EncryptDataAnnotationIntrospector extends NopAnnotationIntrospector {
        private static final long serialVersionUID = 1L;

        @Override
        public Object findDeserializer(Annotated am) {
            EncryptData annotation = am.getAnnotation(EncryptData.class);
            if (annotation != null) {
                return EncryptDataDeserializer.class;
            }

            return null;
        }
    }

    class EncryptDataDeserializer extends StdDeserializer<String> {

        @Reference
       transient DBEncryptDecryptConfigService dbEncryptDecryptConfigService;
        private static final long serialVersionUID = 1L;

        public EncryptDataDeserializer() {
            super(String.class);
        }

        @Override
        public String deserialize(JsonParser p, DeserializationContext ctxt) throws IOException {
            Bundle bundle = FrameworkUtil.getBundle(this.getClass());
            BundleContext bundleContext = bundle.getBundleContext();
            ServiceReference serviceReference = bundleContext.getServiceReference(DBEncryptDecryptConfigService.class);
            DBEncryptDecryptConfigService dbEncryptDecryptConfigService1 = (DBEncryptDecryptConfigService)bundleContext.getService(serviceReference);
            String encProvider = dbEncryptDecryptConfigService1.getEncDecryptProvider();

            ServiceReference serviceReference1 = bundleContext.getServiceReference(EncrypDecryptServiceProviderFactory.class);
            EncrypDecryptServiceProviderFactory encrypDecryptService = (EncrypDecryptServiceProviderFactory) bundleContext.getService(serviceReference1);
            EncrypDecryptService serviceProvider = encrypDecryptService.getEncryptDecryptServiceProvider(encProvider);

            //MD5DigestServiceProviderHandler serviceProvider = new MD5DigestServiceProviderHandler();
            return serviceProvider.encryptData(p.getValueAsString());
            //return p.getValueAsString();

        }
    }
}


