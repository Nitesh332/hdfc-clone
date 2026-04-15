package com.hdfcbank.pws.core.config;

import com.google.gson.JsonArray;

public interface TriggerFlushConfig {
    String getFlushDomain();
    String getCacheWarmerDomain();
    JsonArray getRootPath();
}
