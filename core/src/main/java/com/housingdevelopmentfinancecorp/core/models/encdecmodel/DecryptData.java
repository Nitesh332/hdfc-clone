package com.housingdevelopmentfinancecorp.core.models.encdecmodel;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.fasterxml.jackson.databind.introspect.Annotated;
import com.fasterxml.jackson.databind.introspect.NopAnnotationIntrospector;
import com.fasterxml.jackson.databind.ser.std.StdSerializer;
import com.housingdevelopmentfinancecorp.core.cryptoservices.MD5DigestServiceProviderHandler;

import java.io.IOException;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;


@Retention(RetentionPolicy.RUNTIME)
public @interface DecryptData {
    class DecryptDataAnnotationIntrospector extends NopAnnotationIntrospector {
        private static final long serialVersionUID = 1L;

        @Override
        public Object findSerializer(Annotated am) {
            DecryptData annotation = am.getAnnotation(DecryptData.class);
            if (annotation != null) {
                return DecryptDataSerializer.class;
            }

            return null;
        }
    }

    class DecryptDataSerializer extends StdSerializer<String> {
        private static final long serialVersionUID = 1L;

        public DecryptDataSerializer() {
            super(String.class);
        }

        @Override
        public void serialize(String value, JsonGenerator gen, SerializerProvider provider) throws IOException {
           /* EncrypDecryptServiceProviderFactory encrypDecryptServiceProviderFactory = new EncryptDecryptServiceProviderFactoryImpl();
            EncrypDecryptService encrypDecryptService = encrypDecryptServiceProviderFactory.getEncryptDecryptServiceProvider(Literals.EncryptDecryptConstants.AES_SHA256);
           */
            MD5DigestServiceProviderHandler serviceProvider = new MD5DigestServiceProviderHandler();
            gen.writeString(serviceProvider.decryptData(value));
        }
    }
}


