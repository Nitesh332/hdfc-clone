package com.housingdevelopmentfinancecorp.core.services;

import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.LoggerServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import org.osgi.framework.Bundle;
import org.osgi.framework.BundleContext;
import org.osgi.framework.FrameworkUtil;
import org.osgi.framework.ServiceReference;
import org.osgi.service.component.annotations.Component;

import org.slf4j.Logger;
import javax.crypto.BadPaddingException;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import java.io.UnsupportedEncodingException;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;


@Component(service = LogService.class)
public class LoggerService implements LogService {
    private Logger logger;

    private String secretKey;
    private boolean isEncryptLog;
    public LoggerService(Logger logger,String secretKey, boolean isEncryptLog) {
        this.logger = logger;
        this.secretKey = secretKey;
        this.isEncryptLog = isEncryptLog;
    }
    public void error(String message, boolean value) {
        try {
            this.log(message, LogType.ERROR,value);
        } catch (LoggerServiceException | InvalidKeyException | BadPaddingException | NoSuchAlgorithmException |
                 IllegalBlockSizeException | UnsupportedEncodingException | NoSuchPaddingException e) {
            throw new LoggerServiceExceptionFunction("Error while logging debug message", e);
        }
    }

    public void warn(String message,boolean value) {
        try {
            this.log(message, LogType.WARN,value);
        } catch (LoggerServiceException | InvalidKeyException | BadPaddingException | NoSuchAlgorithmException |
                 IllegalBlockSizeException | NoSuchPaddingException | UnsupportedEncodingException e) {
            throw new LoggerServiceExceptionFunction("Error while logging debug message", e);
        }
    }

    public void info(String message,boolean value) {
        try {
            this.log(message, LogType.INFO,value);
        } catch (LoggerServiceException | InvalidKeyException | BadPaddingException | UnsupportedEncodingException |
                 NoSuchPaddingException | IllegalBlockSizeException | NoSuchAlgorithmException e) {
            throw new LoggerServiceExceptionFunction("Error while logging debug message", e);
        }
    }

    public void debug(String message,boolean value) {
        try {
            this.log(message, LogType.DEBUG,value);
        } catch (LoggerServiceException | UnsupportedEncodingException | NoSuchPaddingException |
                 NoSuchAlgorithmException | IllegalBlockSizeException | InvalidKeyException | BadPaddingException e) {
            throw new LoggerServiceExceptionFunction("Error while logging debug message", e);
        }
    }

    public void trace(String message,boolean value){
        try {
            this.log(message, LogType.TRACE,value);
        } catch (LoggerServiceException | InvalidKeyException | BadPaddingException | UnsupportedEncodingException |
                 NoSuchPaddingException | IllegalBlockSizeException | NoSuchAlgorithmException e) {
            throw new LoggerServiceExceptionFunction("Error while logging debug message", e);
        }
    }

    @Override
    public String checkMaxLength(String message, boolean encryptionFlag, String secretKey) {

        if (encryptionFlag) {
            Bundle bundle = FrameworkUtil.getBundle(this.getClass());
            BundleContext bundleContext = bundle.getBundleContext();
            ServiceReference serviceReference1 = bundleContext.getServiceReference(EncrypDecryptServiceProviderFactory.class);
            EncrypDecryptServiceProviderFactory encrypDecryptService = (EncrypDecryptServiceProviderFactory) bundleContext.getService(serviceReference1);
            EncrypDecryptService serviceProvider = encrypDecryptService.getEncryptDecryptServiceProvider(Literals.EncryptDecryptConstants.AES_SHA256);
            String returnMessage = serviceProvider.encryptData(message);
            return Literals.ENCRYPTED+returnMessage;

        } else {
            String returnMessage = message;
            return returnMessage;
        }
    }

    public enum LogType {
        INFO, WARN, ERROR, DEBUG, TRACE
    }

    private void log(String message, LogType logType, boolean encryptionFlag) throws LoggerServiceException, UnsupportedEncodingException, NoSuchPaddingException, IllegalBlockSizeException, NoSuchAlgorithmException, BadPaddingException, InvalidKeyException {
        String logMessage = checkMaxLength(message, encryptionFlag, secretKey);

        switch (logType) {
            case DEBUG:
                this.logger.debug(logMessage);
                break;

            case INFO:
                this.logger.info(logMessage);
                break;

            case WARN:
                this.logger.warn(logMessage);
                break;

            case ERROR:
                this.logger.error(logMessage);
                break;

            case TRACE:
                this.logger.trace(logMessage);
                break;

            // add default log case exception create custom logic
            default:
                throw new LoggerServiceException("Invalid LogType Selected");
        }
    }
    public class LoggerServiceExceptionFunction extends RuntimeException {
        public LoggerServiceExceptionFunction(String message, Throwable cause) {
            super(message, cause);
        }
    }
}




