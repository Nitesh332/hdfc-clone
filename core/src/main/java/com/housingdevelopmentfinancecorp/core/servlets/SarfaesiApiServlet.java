package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

import javax.servlet.Servlet;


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
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.models.SarfaesiApiModel;
import com.housingdevelopmentfinancecorp.core.services.SarfaesiApiService;

@Component(service = Servlet.class, immediate = true, property = { Constants.SERVICE_DESCRIPTION + "=SarfaesiServlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/hdfchome/sarfaesi/api", "sling.servlet.extensions=" + "json" })
public class SarfaesiApiServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private transient Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient SarfaesiApiService sarfaesiApiService;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws  IOException {

		logger.debug("Sarfaesi Servlet method starts");
		PrintWriter out = response.getWriter();
		response.setContentType("json");
		JsonParser jsonParser = new JsonParser();
		JsonObject jsonObject = (JsonObject) jsonParser.parse(request.getParameter("data"));
		logger.debug("Sarfaesi Servlet Request - {}", jsonObject);

		String city = jsonObject.get("city").getAsString();
		String path = jsonObject.get("path").getAsString();
		JsonObject responseJsonObject = new JsonObject();
		List<SarfaesiApiModel> sarfaesiDataList = sarfaesiApiService.getSarfaesiApiData(city, path);
		JsonArray array = new JsonArray();

		for (int i = 0; i < sarfaesiDataList.size(); i++) {
			JsonObject jsonObjectData = new JsonObject();
			jsonObjectData.addProperty("urlPath", sarfaesiDataList.get(i).getUrlPath());
			jsonObjectData.addProperty("cityName", sarfaesiDataList.get(i).getCityName());
			jsonObjectData.addProperty("name", sarfaesiDataList.get(i).getName());
			jsonObjectData.addProperty("sort", sarfaesiDataList.get(i).getSorting());
			array.add(jsonObjectData);
		}
		responseJsonObject.add("responce", array);
		out.println(responseJsonObject);

		logger.debug("Sarfaesi Servlet method ends");
	}

}
