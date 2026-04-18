package com.hdfcbank.pws.core.config;

import com.google.gson.JsonArray;

public interface MoxVedaConfig {
    String getAPIURL();
    String getAuthHeaderValue();
    String getAuthHeaderKey();
    String getDomainURL();
    String getAPIMethod();
    JsonArray getLanguages();
    boolean isEnabledEvent();
    public String getHomePagePath();

    boolean isEnabledCompletePath();

    String getAPIPath();

    String getCount();

    String getSiteRootPath();
}
