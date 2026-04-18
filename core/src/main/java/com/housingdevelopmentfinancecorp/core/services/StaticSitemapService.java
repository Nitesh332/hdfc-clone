package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonArray;

public interface StaticSitemapService {
	public JsonArray getSitemapDetails(String[] pages, String requestDomain);
}
