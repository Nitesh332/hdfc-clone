package com.hdfcbank.pws.core.config;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = HDFCMailConfigImpl.Config.class)
@Component(service = HDFCMailConfig.class)
public class HDFCMailConfigImpl implements HDFCMailConfig {
    @ObjectClassDefinition(name = "HDFC Bank Send Email Configurations", description = "HDFC Bank Send Email Configurations")
    public @interface Config {

        @AttributeDefinition(name = "Enable Event", description = "True, if HDFC Email Service is enable", type = AttributeType.BOOLEAN)
        boolean enabled() default false;

        @AttributeDefinition(name = "Host Name", description = "Host Name Required")
        String hostName();

        @AttributeDefinition(name = "User Name", description = "User Name Required")
        String userName();

        @AttributeDefinition(name = "Password", description = "Password Required")
        String password();

        @AttributeDefinition(name = "Port", description = "port required")
        String port() default "";

        @AttributeDefinition(name = "Mail Server", description = "Mail Server Required")
        String mailServer() default "";

        @AttributeDefinition(name = "From Email Id", description = "From Email Id Address Required")
        String fromEmailId() default "";

        @AttributeDefinition(name = "TO Email Id", description = "TO Email Id Address Required")
        String[] toEmailAddress() default "";
        @AttributeDefinition(name = "CC Email Id", description = "CC Email Id Address Required")
        String[] ccEmailId();
        @AttributeDefinition(name = "Email Subject", description = "Email Subject Required")
        String subject() default "";
        @AttributeDefinition(name = "Email Templates Root Path", description = "Email Templates Root Path")
        String emailTemplatesPath();
        @AttributeDefinition(name = "Use SSL For SMTP", description = "Use SSL For SMTP")
        boolean sslOnConnect();
        @AttributeDefinition(name = "Use TLS For SMTP", description = "Use TLS For SMTP")
        boolean startTLSEnabled();
        @AttributeDefinition(name = "Use TLS Required For SMTP", description = "Use TLS Required For SMTP")
        boolean startTLSRequired();
        @AttributeDefinition(name = "Enable for troubleshooting", description = "Debug mode Check")
        boolean setDebugCheck() default false;
        @AttributeDefinition(name = "Enable for Authenticator", description = "Enable for Authenticator")
        boolean setAuthenticator() default  false;
        @AttributeDefinition(name = "Enable for MailSession", description = "Enable for MailSession")
        boolean setMailSession() default  false;
        @AttributeDefinition(name = "Mail Session Value", description = "Mail Session Value")
        String setMailSessionValue();
        @AttributeDefinition(name = "Mail Session Key", description = "Mail Session Key")
        String setMailSessionKey();
    }

    String[] toEmailAddress;
    String hostName;
    String userName;
    String password;
    String port;
    String mailServer;
    String fromEmailId;
    String[] ccEmailId;
    boolean enabledEvent;

    String emailTemplatesPath;
    String subject;
    boolean sslOnConnect;
    boolean startTLSEnabled;
    boolean startTLSRequired;
    boolean checkDebug;
    boolean checkAuthenticator;
    boolean checkMailSession;
    String emailSessionKey;
    String emailSessionValue;

    @Activate
    @Modified
    private void activate(HDFCMailConfigImpl.Config hdfcEmailConfig) {
        this.hostName = hdfcEmailConfig.hostName();
        this.userName = hdfcEmailConfig.userName();
        this.password = hdfcEmailConfig.password();
        this.port = hdfcEmailConfig.port();
        this.mailServer = hdfcEmailConfig.mailServer();
        this.fromEmailId = hdfcEmailConfig.fromEmailId();
        this.toEmailAddress=hdfcEmailConfig.toEmailAddress();
        this.ccEmailId = hdfcEmailConfig.ccEmailId();
        this.enabledEvent=hdfcEmailConfig.enabled();
        this.emailTemplatesPath=hdfcEmailConfig.emailTemplatesPath();
        this.subject=hdfcEmailConfig.subject();
        this.sslOnConnect=hdfcEmailConfig.sslOnConnect();
        this.startTLSEnabled=hdfcEmailConfig.startTLSEnabled();
        this.startTLSRequired=hdfcEmailConfig.startTLSRequired();
        this.checkDebug=hdfcEmailConfig.setDebugCheck();
        this.checkAuthenticator=hdfcEmailConfig.setAuthenticator();
        this.checkMailSession=hdfcEmailConfig.setMailSession();
        this.emailSessionKey=hdfcEmailConfig.setMailSessionKey();
        this.emailSessionValue=hdfcEmailConfig.setMailSessionValue();
    }
    @Override
    public String getHostName() {
        return hostName;
    }

    @Override
    public String getUserName() {
        return userName;
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public JsonArray getToEmailAddress() {
        return new Gson().toJsonTree( toEmailAddress).getAsJsonArray();
    }

    @Override
    public String getPort() {
        return port;
    }

    @Override
    public String getMailServer() {
        return mailServer;
    }

    @Override
    public String getFromEmailId() {
        return fromEmailId;
    }

    @Override
    public JsonArray getCcEmailId() {
        return new Gson().toJsonTree(ccEmailId).getAsJsonArray();
    }

    @Override
    public boolean getEnabledEvent() {
        return enabledEvent;
    }

    @Override
    public String getEmailTemplatesPath() {
        return emailTemplatesPath;
    }

    @Override
    public String getSubject() {
        return subject;
    }

    @Override
    public boolean getSSLOnConnect() {
        return sslOnConnect;
    }

    @Override
    public boolean getStartTLSEnabled() {
        return startTLSEnabled;
    }

    @Override
    public boolean getStartTLSRequired() {
        return startTLSRequired;
    }

    @Override
    public boolean getDebugCheck() {
        return checkDebug;
    }

    @Override
    public boolean getCheckAuthenticator() {
        return checkAuthenticator;
    }

    @Override
    public boolean getCheckMailSession() {
        return checkMailSession;
    }

    @Override
    public String getEmailSessionKey() {
        return emailSessionKey;
    }

    @Override
    public String getEmailSessionValue() {
        return emailSessionValue;
    }


}
