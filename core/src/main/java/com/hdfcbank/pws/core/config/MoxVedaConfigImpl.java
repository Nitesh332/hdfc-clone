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

@Designate(ocd = MoxVedaConfigImpl.Config.class)
@Component(service = MoxVedaConfig.class)
public class MoxVedaConfigImpl implements MoxVedaConfig {
    private String notificationAPIURL;
    private String notificationAuthenticationKey;
    private String notificationHeader;
    private String domainUrl;
    private String apiMethod;

    private String homePagePath;
    private  String [] languages;
    private boolean enabledEvent;

    private boolean enabledCompletePath;

    private String siteRootPath;
    private String apiPath;
    private String count;


    @ObjectClassDefinition(name = "HDFC Bank Page Publish API Configuration", description = "HDFC Bank Page Publish API Configuration")
    public @interface Config {
        @AttributeDefinition(name = "Enable Event", description = "True, if Process9 API is enable", type = AttributeType.BOOLEAN)
        boolean enabled() default false;
        @AttributeDefinition(name = "Enable Complete Path", description = "True, If Complete Path is Enable", type = AttributeType.BOOLEAN)
        boolean enabledCompletePath() default false;
        @AttributeDefinition(name = "Home Page Root Path", description = "Home Page Root Path")
        String homePagePath() default "/content/hdfcbankpws/in/en/personal-banking";

        @AttributeDefinition(name = "Site Root Path", description = "Site Root Path")
        String siteRootPath() default "/content/hdfcbankpws/in/en" ;

        @AttributeDefinition(name = "Domain URL", description = "Domain URL")
        String domainUrl();
        @AttributeDefinition(name = "API Method", description = "API Method")
        String apiMethod();
        @AttributeDefinition(name = "API URL", description = "API URL")
        String notificationAPIURL();
        @AttributeDefinition(name = "Auth Header Key", description = "Auth Header Key")
        String notificationHeader();
        @AttributeDefinition(name = "Auth Header Value", description = "Auth Header Value")
        String notificationAuthenticationKey();
        @AttributeDefinition(name = "Languages", description = "Languages")
        String[] languages();
        @AttributeDefinition(name = "Retry Attempt Count", description = "Retry Attempt Count")
        String count();
        @AttributeDefinition(name = "Retry Data Root Path", description = "Retry Data Root Path")
        String apiPath();
    }

    @Activate
    @Modified
    private void activate(Config moxVedaAPIConfig) {
        this.notificationAPIURL =moxVedaAPIConfig.notificationAPIURL();
        this.notificationAuthenticationKey=moxVedaAPIConfig.notificationAuthenticationKey();
        this.notificationHeader=moxVedaAPIConfig.notificationHeader();
        this.domainUrl=moxVedaAPIConfig.domainUrl();
        this.apiMethod=moxVedaAPIConfig.apiMethod();
        this.languages=moxVedaAPIConfig.languages();
        this.enabledEvent=moxVedaAPIConfig.enabled();
        this.enabledCompletePath=moxVedaAPIConfig.enabledCompletePath();
        this.homePagePath=moxVedaAPIConfig.homePagePath();
        this.apiPath=moxVedaAPIConfig.apiPath();
        this.count=moxVedaAPIConfig.count();
        this.siteRootPath = moxVedaAPIConfig.siteRootPath();
    }
    @Override
    public String getAPIURL() {
        return notificationAPIURL;
    }

    @Override
    public String getAuthHeaderValue() {
        return notificationAuthenticationKey;
    }

    @Override
    public String getAuthHeaderKey() {
        return notificationHeader;
    }

    @Override
    public String getDomainURL() {
        return domainUrl;
    }

    @Override
    public String getAPIMethod() {
        return apiMethod;
    }

    @Override
    public JsonArray getLanguages() {
        return  new Gson().toJsonTree(languages).getAsJsonArray();
    }

    @Override
    public boolean isEnabledEvent() {
        return enabledEvent;
    }
    @Override
    public String getHomePagePath() {
        return homePagePath;
    }
    @Override
    public boolean isEnabledCompletePath() {
        return enabledCompletePath;
    }
    @Override
    public String getAPIPath(){
        return apiPath;
    }

    @Override
    public String getCount() {
        return count;
    }
    @Override
    public String getSiteRootPath() {
        return siteRootPath;
    }

}
