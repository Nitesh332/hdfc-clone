package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.CurrentVacanciesModel;

public interface CurrentVacanciesDetailsService {
	List<CurrentVacanciesModel> getCurrentVacanciesDetailsService(String path, ResourceHelper resourceHelper, int start,
			int end);
}
