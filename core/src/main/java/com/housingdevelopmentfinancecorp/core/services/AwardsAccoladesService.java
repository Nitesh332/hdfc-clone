package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.AwardAccoladesModel;

public interface AwardsAccoladesService {

	List<AwardAccoladesModel> getAwardAccoladesDetails(String searchPath, ResourceHelper resourceHelper,
			String ascDesc);

	List<AwardAccoladesModel> getAwardAccoladesYearDetail(String searchPath, ResourceHelper resourceHelper,
			String ascDesc);
}
