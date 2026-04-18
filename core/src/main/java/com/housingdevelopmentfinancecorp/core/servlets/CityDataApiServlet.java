package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.models.CityDataApiModel;
import com.housingdevelopmentfinancecorp.core.services.CityDataApiService;

@Component(service = Servlet.class, immediate = true, property = { Constants.SERVICE_DESCRIPTION + "=City Data Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.resourceTypes=" + "/hdfchome/city/data/api",
		"sling.servlet.extensions=" + "json" })
public class CityDataApiServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private transient Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient CityDataApiService cityDataApiService;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {

		log.debug("City Data Api Servlet method starts:");
		PrintWriter out = response.getWriter();
		response.setContentType("json");
		String[] s = request.getRequestPathInfo().getSelectors();
		String searchPath = "";
		Map<String, String> map = new HashMap<>();
		map.put("ourbranchs", "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/our-branch");
		map.put("officesmiddleeast",
				"/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/offices-middle-east");
		map.put("nriinterimcountries",
				"/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/nri-interim-countries");
		map.put("getemilocations",
				"/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/get-emi-locations/get-emi-locations");
		map.put("auctionproperties",
				"/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/auction/autcion-properties-cf");
		map.put("city", "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/city/city");
		map.put("country",
				"/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/country/countries");
		searchPath = map.get(s[0]);
		JsonObject responseJsonObject = new JsonObject();
		List<CityDataApiModel> cityApiData = cityDataApiService.getCityData(searchPath);
		JsonArray array = new JsonArray();
		for (int i = 0; i < cityApiData.size(); i++) {
			JsonObject jsonObjectData = null;
			for (int j = 0; j < cityApiData.get(i).getEnterAutcionCityName().size(); j++) {
				jsonObjectData = new JsonObject();
				jsonObjectData.addProperty("cityName", cityApiData.get(i).getEnterAutcionCityName().get(j));
				array.add(jsonObjectData);
			}
		}
		responseJsonObject.add("responseJson", array);
		out.println(responseJsonObject);

		log.debug("City Data Api Servlet method ends:");
	}
}
