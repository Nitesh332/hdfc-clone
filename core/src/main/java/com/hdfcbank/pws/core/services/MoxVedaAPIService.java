package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;

public interface MoxVedaAPIService {
    JsonObject callLanguageAPI(String resource,String count);
}
