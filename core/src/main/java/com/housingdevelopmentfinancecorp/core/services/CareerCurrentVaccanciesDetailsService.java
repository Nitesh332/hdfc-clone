package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.CareerCurrentVaccanciesModel;

public interface CareerCurrentVaccanciesDetailsService {

	List<CareerCurrentVaccanciesModel> getCurrentVaccancies(ResourceHelper resourceHelper, String searchPath, int start,
			int end);

}
