package com.housingdevelopmentfinancecorp.core.models;

import java.util.ArrayList;
import java.util.List;

public class CityDataApiModel {

	private List<String> enterAutcionCityName;

	public List<String> getEnterAutcionCityName() {
		return new ArrayList<>(this.enterAutcionCityName);
	}

	public void setEnterAutcionCityName(List<String> enterAutcionCity) {
		this.enterAutcionCityName = enterAutcionCity;
	}
}
