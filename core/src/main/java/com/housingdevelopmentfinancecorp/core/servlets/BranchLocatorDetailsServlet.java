package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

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
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.BranchLocatorModel;
import com.housingdevelopmentfinancecorp.core.services.BranchLocatorDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "=BranchLocatorSearchServlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + HdfcHomeLoanConstants.BRANCHLOCATORSEARCHSERVLET,
		"sling.servlet.extensions=" + "json" })
public class BranchLocatorDetailsServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	@Reference
	private transient HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	private transient Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient BranchLocatorDetailsService branchLocatorDetailsService;

	@Reference
	private transient ResourceHelper resourceHelper;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		logger.debug("Branch Locator Details Servlet method starts:");
		PrintWriter writer = response.getWriter();

		try {
			response.setContentType("application/json");
			JsonParser parser1 = new JsonParser();

			JsonObject requestBody = (JsonObject) parser1.parse(request.getParameter("data"));
			String searchPath = requestBody.get("path").getAsString();
			logger.debug("Branch Locator Details Servlet Request - {}", requestBody);

			String country = requestBody.get(HdfcHomeLoanConstants.COUNTRY_SMALL).getAsString().trim();
			String state = requestBody.get(HdfcHomeLoanConstants.STATE_SMALL).getAsString().trim();
			String city = requestBody.get(HdfcHomeLoanConstants.CITY_SMALL).getAsString().trim();
			String type=getUserType(country,state,city);

			List<BranchLocatorModel> branchLocatorModels = branchLocatorDetailsService
					.getBranchLocatorDetailsService(searchPath, resourceHelper);
			JsonObject finalObj = new JsonObject();
			JsonArray branchLocatorArray = new JsonArray();
			for (int i = 0; i < branchLocatorModels.size(); i++) {

				switch (type) {
				case (HdfcHomeLoanConstants.COUNTRY_SMALL): {
					if (branchLocatorModels.get(i).getCountry().trim().equalsIgnoreCase(country)) {
						branchLocatorArray.add(getBranchData(i, branchLocatorModels));
					}
				}
					break;
				case (HdfcHomeLoanConstants.STATE_SMALL): {
					if (branchLocatorModels.get(i).getState().trim().equalsIgnoreCase(state)) {
						branchLocatorArray.add(getBranchData(i, branchLocatorModels));
					}
				}
					break;
				case (HdfcHomeLoanConstants.CITY_SMALL): {
					if (branchLocatorModels.get(i).getCity().trim().equalsIgnoreCase(city)) {
						branchLocatorArray.add(getBranchData(i, branchLocatorModels));
					}
				}
					break;
				default: {
					branchLocatorArray.add(getBranchData(i, branchLocatorModels));
				}
				}
			}
			finalObj.add("BranchLocator", branchLocatorArray);

			writer.println(finalObj);

		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
			writer.println("Exception " + e.toString());
		}

		logger.debug("Branch Locator Details Servlet method ends:");
	}

	public JsonObject getBranchData(int i, List<BranchLocatorModel> branchLocatorModels) {
		logger.debug("Branch Locator Details Servlet- getBranchData method starts:");
		JsonObject branchLocatorObj = new JsonObject();
		branchLocatorObj.addProperty(HdfcHomeLoanConstants.TITLE, branchLocatorModels.get(i).getTitle());
		branchLocatorObj.addProperty(HdfcHomeLoanConstants.CITY_SMALL, branchLocatorModels.get(i).getCity());
		branchLocatorObj.addProperty(HdfcHomeLoanConstants.STATE_SMALL, branchLocatorModels.get(i).getState());
		branchLocatorObj.addProperty(HdfcHomeLoanConstants.COUNTRY_SMALL, branchLocatorModels.get(i).getCountry());
		branchLocatorObj.addProperty("address", branchLocatorModels.get(i).getAddress());
		branchLocatorObj.addProperty("district", branchLocatorModels.get(i).getDistrict());
		branchLocatorObj.addProperty("field_branch_code", branchLocatorModels.get(i).getFieldBranchCode());
		branchLocatorObj.addProperty("latitude", branchLocatorModels.get(i).getLatitude());
		branchLocatorObj.addProperty("longitude", branchLocatorModels.get(i).getLongitude());
		branchLocatorObj.addProperty("email", branchLocatorModels.get(i).getEmail());
		branchLocatorObj.addProperty("pincode", branchLocatorModels.get(i).getPincode());
		branchLocatorObj.addProperty("telephone", branchLocatorModels.get(i).getTelephone());
		branchLocatorObj.addProperty("main_branch", branchLocatorModels.get(i).getMainBranch());
		branchLocatorObj.addProperty("type", branchLocatorModels.get(i).getType());
		branchLocatorObj.addProperty("working_hours", branchLocatorModels.get(i).getWorkingHours());
		branchLocatorObj.addProperty("branchUrl", branchLocatorModels.get(i).getBranchUrl());
		logger.debug("Branch Locator Details Servlet- getBranchData method ends:");
		return branchLocatorObj;
	}
	public String getUserType(String country,String state,String city){
		String type = "";

		if (!country.isEmpty() && state.isEmpty() && city.isEmpty()) {
			type = HdfcHomeLoanConstants.COUNTRY_SMALL;
		} else if (!state.isEmpty() && city.isEmpty()) {
			type = HdfcHomeLoanConstants.STATE_SMALL;
		} else if (!city.isEmpty()) {
			type = HdfcHomeLoanConstants.CITY_SMALL;
		}
		return type;
	}

}
