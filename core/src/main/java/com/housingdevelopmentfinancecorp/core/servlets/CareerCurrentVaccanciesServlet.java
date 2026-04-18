package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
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
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.CareerCurrentVaccanciesModel;
import com.housingdevelopmentfinancecorp.core.services.CareerCurrentVaccanciesDetailsService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "=HDFC LIFE Endpoint Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/apps/hdfchomeloan/career-api", "sling.servlet.extensions=" + "json" })
public class CareerCurrentVaccanciesServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private transient Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient CareerCurrentVaccanciesDetailsService careerCurrentVaccanciesDetailsService;

	@Reference
	private transient ResourceHelper resourceHelper;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {

		log.debug("Career Current Vaccancies Servlet doGet Method Starts:");
		String na = "na";
		String[] s = request.getRequestPathInfo().getSelectors();
		String city = s[0];
		String job = s[1];
		int firstValue = Integer.parseInt(s[2]);
		int secondValue = Integer.parseInt(s[3]);
		int c = 0;

		JsonArray jsonArray = new JsonArray();
		List<CareerCurrentVaccanciesModel> careerCurrentVaccanciesModelList = careerCurrentVaccanciesDetailsService
				.getCurrentVaccancies(resourceHelper,
						"/content/dam/housingdevelopmentfinancecorp/content-fragments/current-vacancies", firstValue,
						secondValue);
		String type = "";
		if (!city.equalsIgnoreCase(na) && job.equalsIgnoreCase(na)) {
			type = "city";
		} else if (city.equalsIgnoreCase(na) && !job.equalsIgnoreCase(na)) {
			type = "job";
		} else if (!city.equalsIgnoreCase(na) && !job.equalsIgnoreCase(na)) {
			type = "city_job";
		} else if (city.equalsIgnoreCase(na) && job.equalsIgnoreCase(na)) {
			type = "default";
		} else {
			type = "not";
		}

		int a = 0;
		if (firstValue != 0) {
			a = firstValue;
		} else {
			a = 0;
		}
		int b = 0;
		if (secondValue != 0 && careerCurrentVaccanciesModelList.size() >= secondValue) {
			b = secondValue;
		} else {
			b = careerCurrentVaccanciesModelList.size();
		}
		JsonObject jsonAllData = new JsonObject();
		for (int i = a; i < b; i++) {
			JsonObject jsonObject = new JsonObject();
			switch (type) {
			case "city": {
				if (careerCurrentVaccanciesModelList.get(i).getAltTitle().equalsIgnoreCase(city)) {
					jsonObject.addProperty(HdfcHomeLoanConstants.ALT_TITLE,
							careerCurrentVaccanciesModelList.get(i).getAltTitle());
					jsonObject.addProperty(HdfcHomeLoanConstants.TITLE,
							careerCurrentVaccanciesModelList.get(i).getTitle());
					jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONLINK,
							careerCurrentVaccanciesModelList.get(i).getCallToActionLink());
					jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION_TEXT,
							careerCurrentVaccanciesModelList.get(i).getDescription());
					jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONTEXT,
							careerCurrentVaccanciesModelList.get(i).getCallToActionText());
					jsonObject.addProperty(HdfcHomeLoanConstants.IMAGE_ALTTITLE,
							careerCurrentVaccanciesModelList.get(i).getImageAltText());
					jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
							careerCurrentVaccanciesModelList.get(i).getAltDescription());
					jsonObject.addProperty(HdfcHomeLoanConstants.DATA,
							careerCurrentVaccanciesModelList.get(i).getJobProfiles().toString());
					jsonObject.addProperty(HdfcHomeLoanConstants.UPLOAD_DATE,
							careerCurrentVaccanciesModelList.get(i).getUploadDate());
					jsonArray.add(jsonObject);
				}
				c = jsonArray.size();
			}
				break;
			case "job": {
				for (int j = 0; j < careerCurrentVaccanciesModelList.get(i).getJobProfiles().size(); j++) {
					if (careerCurrentVaccanciesModelList.get(i).getJobProfiles().get(j).equalsIgnoreCase(job)) {
						jsonObject.addProperty(HdfcHomeLoanConstants.ALT_TITLE,
								careerCurrentVaccanciesModelList.get(i).getAltTitle());
						jsonObject.addProperty(HdfcHomeLoanConstants.TITLE,
								careerCurrentVaccanciesModelList.get(i).getTitle());
						jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONLINK,
								careerCurrentVaccanciesModelList.get(i).getCallToActionLink());
						jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION_TEXT,
								careerCurrentVaccanciesModelList.get(i).getDescription());
						jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
								careerCurrentVaccanciesModelList.get(i).getAltDescription());
						jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONTEXT,
								careerCurrentVaccanciesModelList.get(i).getCallToActionText());
						jsonObject.addProperty(HdfcHomeLoanConstants.IMAGE_ALTTITLE,
								careerCurrentVaccanciesModelList.get(i).getImageAltText());
						jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
								careerCurrentVaccanciesModelList.get(i).getAltDescription());
						jsonObject.addProperty(HdfcHomeLoanConstants.ID_TEXT,
								careerCurrentVaccanciesModelList.get(i).getId());
						jsonObject.addProperty(HdfcHomeLoanConstants.UPLOAD_DATE,
								careerCurrentVaccanciesModelList.get(i).getUploadDate());
						for (String jobProfile : careerCurrentVaccanciesModelList.get(i).getJobProfiles()) {
							jsonObject.addProperty(HdfcHomeLoanConstants.JOB_LIST, jobProfile);
						}
						jsonArray.add(jsonObject);
					}
				}
				c = jsonArray.size();
			}
				break;

			case "city_job": {
				for (int j = 0; j < careerCurrentVaccanciesModelList.get(i).getJobProfiles().size(); j++) {
					if (careerCurrentVaccanciesModelList.get(i).getAltTitle().equalsIgnoreCase(city)
							&& careerCurrentVaccanciesModelList.get(i).getJobProfiles().get(j).equalsIgnoreCase(job)) {
						jsonObject.addProperty(HdfcHomeLoanConstants.ALT_TITLE,
								careerCurrentVaccanciesModelList.get(i).getAltTitle());
						jsonObject.addProperty(HdfcHomeLoanConstants.TITLE,
								careerCurrentVaccanciesModelList.get(i).getTitle());
						jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONLINK,
								careerCurrentVaccanciesModelList.get(i).getCallToActionLink());
						jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION_TEXT,
								careerCurrentVaccanciesModelList.get(i).getDescription());
						jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
								careerCurrentVaccanciesModelList.get(i).getAltDescription());
						jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONTEXT,
								careerCurrentVaccanciesModelList.get(i).getCallToActionText());
						jsonObject.addProperty(HdfcHomeLoanConstants.IMAGE_ALTTITLE,
								careerCurrentVaccanciesModelList.get(i).getImageAltText());
						jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
								careerCurrentVaccanciesModelList.get(i).getAltDescription());
						jsonObject.addProperty(HdfcHomeLoanConstants.ID_TEXT,
								careerCurrentVaccanciesModelList.get(i).getId());
						jsonObject.addProperty(HdfcHomeLoanConstants.UPLOAD_DATE,
								careerCurrentVaccanciesModelList.get(i).getUploadDate());
						for (String jobProfile : careerCurrentVaccanciesModelList.get(i).getJobProfiles()) {
							jsonObject.addProperty(HdfcHomeLoanConstants.JOB_LIST, jobProfile);
						}

						jsonArray.add(jsonObject);
					}
				}
				c = jsonArray.size();
			}
				break;
			case "not": {
				if (careerCurrentVaccanciesModelList.get(i).getAltTitle().equalsIgnoreCase(city)) {
					jsonObject.addProperty("altTitle", careerCurrentVaccanciesModelList.get(i).getAltTitle());
					for (int j = 0; j < careerCurrentVaccanciesModelList.get(i).getJobProfiles().size(); j++) {
						if (careerCurrentVaccanciesModelList.get(i).getJobProfiles().get(j).equalsIgnoreCase(job)) {
							jsonObject.addProperty(HdfcHomeLoanConstants.ALT_TITLE,
									careerCurrentVaccanciesModelList.get(i).getAltTitle());
							jsonObject.addProperty(HdfcHomeLoanConstants.TITLE,
									careerCurrentVaccanciesModelList.get(i).getTitle());
							jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONLINK,
									careerCurrentVaccanciesModelList.get(i).getCallToActionLink());
							jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION_TEXT,
									careerCurrentVaccanciesModelList.get(i).getDescription());
							jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
									careerCurrentVaccanciesModelList.get(i).getAltDescription());
							jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONTEXT,
									careerCurrentVaccanciesModelList.get(i).getCallToActionText());
							jsonObject.addProperty(HdfcHomeLoanConstants.IMAGE_ALTTITLE,
									careerCurrentVaccanciesModelList.get(i).getImageAltText());
							jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
									careerCurrentVaccanciesModelList.get(i).getAltDescription());
							jsonObject.addProperty(HdfcHomeLoanConstants.ID_TEXT,
									careerCurrentVaccanciesModelList.get(i).getId());
							jsonObject.addProperty(HdfcHomeLoanConstants.UPLOAD_DATE,
									careerCurrentVaccanciesModelList.get(i).getUploadDate());
							for (String jobProfile : careerCurrentVaccanciesModelList.get(i).getJobProfiles()) {
								jsonObject.addProperty(HdfcHomeLoanConstants.JOB_LIST, jobProfile);
							}
							jsonArray.add(jsonObject);
						}
					}
					c = jsonArray.size();
				}

			}
				break;
			default: {
				jsonObject.addProperty(HdfcHomeLoanConstants.ALT_TITLE,
						careerCurrentVaccanciesModelList.get(i).getAltTitle());
				jsonObject.addProperty(HdfcHomeLoanConstants.TITLE, careerCurrentVaccanciesModelList.get(i).getTitle());
				jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONLINK,
						careerCurrentVaccanciesModelList.get(i).getCallToActionLink());
				jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION_TEXT,
						careerCurrentVaccanciesModelList.get(i).getDescription());
				jsonObject.addProperty(HdfcHomeLoanConstants.ALTDESCRIPTION,
						careerCurrentVaccanciesModelList.get(i).getAltDescription());
				jsonObject.addProperty(HdfcHomeLoanConstants.CALL_TO_ACTIONTEXT,
						careerCurrentVaccanciesModelList.get(i).getCallToActionText());
				jsonObject.addProperty(HdfcHomeLoanConstants.IMAGE_ALTTITLE,
						careerCurrentVaccanciesModelList.get(i).getImageAltText());
				jsonObject.addProperty(HdfcHomeLoanConstants.ID_TEXT, careerCurrentVaccanciesModelList.get(i).getId());
				jsonObject.addProperty(HdfcHomeLoanConstants.UPLOAD_DATE,
						careerCurrentVaccanciesModelList.get(i).getUploadDate());
				for (String jobProfile : careerCurrentVaccanciesModelList.get(i).getJobProfiles()) {
					jsonObject.addProperty(HdfcHomeLoanConstants.JOB_LIST, jobProfile);
				}
				jsonArray.add(jsonObject);

			}
				c = careerCurrentVaccanciesModelList.size();
			}

		}

		jsonAllData.add("data", jsonArray);
		jsonAllData.addProperty("totalCount", c);
		response.setContentType("json");
		response.getWriter().println(jsonAllData);
		log.debug("Career Current Vaccancies Servlet doGet Method Ends:");
	}
}
