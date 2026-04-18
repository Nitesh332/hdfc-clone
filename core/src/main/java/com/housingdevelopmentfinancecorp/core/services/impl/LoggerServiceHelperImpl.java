package com.housingdevelopmentfinancecorp.core.services.impl;



import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.LoggerFactory;

@Designate(ocd = LoggerServiceHelperImpl.Config.class)
@Component(service = LoggerServiceHelper.class, immediate = true)
public class LoggerServiceHelperImpl implements LoggerServiceHelper {

    @ObjectClassDefinition(name = "Logger Message Length Configuration", description = "Logger Message Length")

    public @interface Config {
        @AttributeDefinition(name = "Message Max Length", description = "Add Message Length here")
        int messageMaxLength() default 50;

        @AttributeDefinition(name = "Encryption Flag", description = "Encrypt Flag to Check Status")
        boolean isEncryptLog() default false;

        @AttributeDefinition(name = "SecretKey Value", description = "Secret Key for Encryption")
        String secretKey() default "abcd";
    }

    int messageMaxLength;
    boolean isEncryptLog;
    String secretKey;


    @Activate
    @Modified
    public void activate(Config config) {
        this.messageMaxLength = config.messageMaxLength();
        this.isEncryptLog = config.isEncryptLog();
        this.secretKey = config.secretKey();
    }

    @Override
    public int maxMessageLength() {
        return this.messageMaxLength;
    }

    @Override
    public LoggerService createLoggerService(Class c) {
        return new LoggerService(LoggerFactory.getLogger(c), secretKey, isEncryptLog);
    }
}

/// 1. enable the logger encrption flag default false
/// 2. secret key for encrpytion