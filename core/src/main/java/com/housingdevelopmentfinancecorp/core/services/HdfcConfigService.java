package com.housingdevelopmentfinancecorp.core.services;

import java.util.Map;

public interface HdfcConfigService {

	Map<String, String> getHdfcConfig();

	String enabledAPIResponseType();
}
