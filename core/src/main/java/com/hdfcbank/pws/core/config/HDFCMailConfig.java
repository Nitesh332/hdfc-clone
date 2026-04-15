package com.hdfcbank.pws.core.config;

import com.google.gson.JsonArray;

public interface HDFCMailConfig {
    String getHostName();
    String getUserName();
    String getPassword();
    JsonArray getToEmailAddress();
    String getPort();
    String getMailServer();
    String getFromEmailId();
    JsonArray getCcEmailId();
    boolean getEnabledEvent();
    String getEmailTemplatesPath();
    String getSubject();
    boolean getSSLOnConnect();
    boolean getStartTLSEnabled();
    boolean getStartTLSRequired();

    boolean getDebugCheck();
    boolean getCheckAuthenticator();
    boolean getCheckMailSession();
    String getEmailSessionKey();
    String getEmailSessionValue();

}
