package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

import org.apache.sling.api.resource.Resource;

public interface BetterMoneyChoiceService {
	Map<String, List<Map<String, Object>>> getContentFragmentData(String cfRootPath);

	Map<String, Object> getDataFromContentFregment(Resource resource);

	Map<String, Object> getContentFragment(String cfRootPath);
}
