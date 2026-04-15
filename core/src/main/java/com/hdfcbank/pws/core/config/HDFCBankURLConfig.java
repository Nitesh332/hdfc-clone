package com.hdfcbank.pws.core.config;

import com.google.gson.JsonArray;

public interface HDFCBankURLConfig {
    JsonArray getInnerPagePath();

    boolean getDisableDMDomain();

    String getDomainName();
	String hdfcDamBaseUrl();
	 String contentBaseUrl();
	String pdfBaseUrl();
}
