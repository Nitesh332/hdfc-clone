package com.hdfcbank.pws.core.services.impl;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCMailConfig;
import com.hdfcbank.pws.core.services.HdfcEmailService;
import com.hdfcbank.pws.core.services.ResourceHelper;

import org.apache.commons.mail.DefaultAuthenticator;
import org.apache.commons.mail.EmailException;
import org.apache.commons.mail.HtmlEmail;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import javax.jcr.Node;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import java.util.*;
@Component(service = HdfcEmailService.class, immediate = true)
public class HdfcEmailServiceImpl implements HdfcEmailService {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    HDFCMailConfig hdfcMailConfig;
    @Reference
    ResourceHelper resourceHelper;
    JsonArray toEmail;
    JsonArray ccEmail;
    String subject;
    boolean smtpSSL;
    boolean smtpTLS;
    boolean smtpTLSRequired;
    boolean emailSentSuccessfully;
    boolean checkDebugValue;
    boolean checkAuthenticator;
    boolean checkMailSession;
    String emailSessionKey;
    String emailSessionValue;
    @Override
    public boolean sendEmail(JsonObject responseObject) {

        try {
            toEmail=hdfcMailConfig.getToEmailAddress();
            subject=hdfcMailConfig.getSubject();
            smtpSSL=hdfcMailConfig.getSSLOnConnect();
            smtpTLS=hdfcMailConfig.getStartTLSEnabled();
            smtpTLSRequired=hdfcMailConfig.getStartTLSRequired();
            ccEmail=hdfcMailConfig.getCcEmailId();
            checkDebugValue=hdfcMailConfig.getDebugCheck();
            checkAuthenticator=hdfcMailConfig.getCheckAuthenticator();
            checkMailSession=hdfcMailConfig.getCheckMailSession();
            emailSessionKey=hdfcMailConfig.getEmailSessionKey();
            emailSessionValue=hdfcMailConfig.getEmailSessionValue();
            emailSentSuccessfully =sendEmail(hdfcMailConfig.getHostName(),Integer.parseInt(hdfcMailConfig.getPort()),hdfcMailConfig.getUserName(),hdfcMailConfig.getUserName(),hdfcMailConfig.getPassword(),responseObject);
        } catch (RuntimeException | EmailException  ex) {
            logger.error("EMail Exception : {}",ex.getMessage(),ex);
            emailSentSuccessfully = false;
        }
        logger.debug("Email Sent Status - {}",emailSentSuccessfully );
        logger.debug("send mail method Ends:");
        return emailSentSuccessfully;
    }

    public String getFinalMessage(JsonObject templateDetailsJson)  {
        String templateString = getTemplateString(hdfcMailConfig.getEmailTemplatesPath());
        Set<String> keys = templateDetailsJson.keySet();
        for (String key : keys) {
            templateString = templateString.replaceAll("\\{\\{" + key + "\\}\\}", String.valueOf(templateDetailsJson.get(key)));
        }
        return templateString;
    }

    public String getTemplateString(String handlerName) {

        String templateString = "";
        ResourceResolver resourceResolver = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            Resource resource = resourceResolver.getResource(handlerName);
            Node node = resource.adaptTo(Node.class);
            if (node.hasProperty("emailtemplate")) {
                Property property = node.getProperty("emailtemplate");
                templateString = property.getString();
            }
        } catch (RuntimeException | RepositoryException ex) {
            logger.error("Email Service - {}", ex.getMessage(),ex);
        }finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
        return templateString;
    }
    public boolean sendEmail(String smtpHost,int smtpPort,String smtpDefaultFrom,String smtpUser,String smtpPassword,JsonObject responseObject) throws EmailException {
        HtmlEmail email=new HtmlEmail();
        email.setHostName(smtpHost);
        email.setSmtpPort(smtpPort);
        email.setFrom(smtpDefaultFrom);
        if (smtpUser != null && !smtpUser.isEmpty()&&checkAuthenticator) {
            email.setAuthenticator(new DefaultAuthenticator(smtpUser, smtpPassword));
        }
        email.setSubject(this.subject);
        for(int i=0;i<toEmail.size();i++) {
            email.addTo(toEmail.get(i).getAsString());
        }
        for(int i=0;i<ccEmail.size();i++) {
            email.addCc(ccEmail.get(i).getAsString());
        }

        if (smtpUser != null && smtpUser.length() > 0) {
            email.setAuthenticator(new DefaultAuthenticator(smtpUser, smtpPassword));
        }
        email.setHtmlMsg(getFinalMessage(responseObject));

        email.setSSLOnConnect(this.smtpSSL);
        email.setStartTLSEnabled(this.smtpTLS);
        email.setStartTLSRequired(this.smtpTLSRequired);
        email.setDebug(checkDebugValue);
        if(checkMailSession) {
            email.getMailSession().getProperties().put(emailSessionKey, emailSessionValue);
        }
        email.send();

        return true;
    }
}
