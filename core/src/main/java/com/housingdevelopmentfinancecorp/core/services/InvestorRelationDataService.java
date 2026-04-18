package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.InvestorRelationsCategoryModel;

public interface InvestorRelationDataService {
	List<InvestorRelationsCategoryModel> getPDFDetailsService(String selector);
}
