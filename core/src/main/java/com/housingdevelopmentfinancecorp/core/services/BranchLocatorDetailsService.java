package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.BranchLocatorModel;

public interface BranchLocatorDetailsService {
	List<BranchLocatorModel> getBranchLocatorDetailsService(String path, ResourceHelper resourceHelper);
}
