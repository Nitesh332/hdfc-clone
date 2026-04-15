package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;

public interface MoxVedaAPIService {
	JsonObject callLanguageAPI(JsonObject requestObject, String nodeName, String apiURl, String authHeaderKey,
			String authHeaderValue, boolean value);
}
