package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.SarfaesiApiModel;

public interface SarfaesiApiService {

	List<SarfaesiApiModel> getSarfaesiApiData(String city, String path);

}
