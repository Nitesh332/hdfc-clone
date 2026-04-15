package com.hdfcbank.pws.core.config;

import com.google.gson.JsonArray;

public interface HeaderMenuConfig {
	String getHeaderRootPath();

	String getFooterRootPath();
	JsonArray getCFPath();
}
