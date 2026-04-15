package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

public interface GetFaqCFService {

	List<Map<String, String>> getFaqCfData(String faqUrl);
}
