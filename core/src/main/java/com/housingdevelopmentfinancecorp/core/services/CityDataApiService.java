package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.CityDataApiModel;

public interface CityDataApiService {
	List<CityDataApiModel> getCityData(String searchPath);
}
