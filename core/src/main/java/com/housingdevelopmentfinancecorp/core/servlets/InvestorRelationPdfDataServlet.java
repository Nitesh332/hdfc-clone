package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

import javax.servlet.Servlet;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.InvestorRelationsCategoryModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.InvestorRelationDataService;

@Component(service = Servlet.class, property = { "sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/hdfchome/data/pdfGetData", "sling.servlet.extensions=" + "json" })
public class InvestorRelationPdfDataServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	@Reference
	private transient HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	private transient InvestorRelationDataService investorRelationDataService;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
		response.setContentType("application/json");
		String pdfFolderSelector = request.getParameter("type");
		response.setContentType("application/json");

		JsonObject rootJson = new JsonObject();
		JsonObject jsonObjectData = new JsonObject();
		List<InvestorRelationsCategoryModel> investorRelationsCategoryModels = investorRelationDataService
				.getPDFDetailsService(pdfFolderSelector);
		if (!investorRelationsCategoryModels.isEmpty()) {
			Collections.sort(investorRelationsCategoryModels, new Comparator<InvestorRelationsCategoryModel>() {
				@Override
				public int compare(InvestorRelationsCategoryModel o1, InvestorRelationsCategoryModel o2) {
					if (o1.getDate() == null || o2.getDate() == null)
						return 0;
					return o2.getDate().compareTo(o1.getDate());
				}
			});

			JsonArray jsonArrayData = new JsonArray();

			for (int i = 0; i < investorRelationsCategoryModels.size(); i++) {
				JsonObject jsonObject = new JsonObject();
				Map<String, String> categoryMap = investorRelationsCategoryModels.get(i).getLevel();
				categoryMap.entrySet().forEach(entry -> jsonObject.addProperty(entry.getKey(), entry.getValue()));
				jsonObject.addProperty("folderTitle", investorRelationsCategoryModels.get(i).getFolderTitle());
				jsonObject.addProperty("title", investorRelationsCategoryModels.get(i).getPdfTitle());
				jsonObject.addProperty("dataPath", investorRelationsCategoryModels.get(i).getPdfPath());
				jsonObject.addProperty("type", investorRelationsCategoryModels.get(i).getPdfType());
				jsonObject.addProperty("name", investorRelationsCategoryModels.get(i).getTitle());
				jsonObject.addProperty("pdfPathAlt", investorRelationsCategoryModels.get(i).getPdfPathAlt());
				if (investorRelationsCategoryModels.get(i).getUploadDate().equals(HdfcHomeLoanConstants.DATEVALUE)) {
					jsonObject.addProperty("createdDate", (Boolean) null);
				} else {
					jsonObject.addProperty("createdDate", investorRelationsCategoryModels.get(i).getUploadDate());
				}
				jsonObject.addProperty("ctaText", investorRelationsCategoryModels.get(i).getCtaText());
				jsonObject.addProperty("ctaLink", investorRelationsCategoryModels.get(i).getCtaLink());
				jsonObject.addProperty("pdfCategory", investorRelationsCategoryModels.get(i).getCategory());

				jsonArrayData.add(jsonObject);
			}
			JsonObject jsonObject = new JsonObject();
			jsonObjectData.add("pdf", jsonArrayData);
			rootJson.add(pdfFolderSelector, jsonObjectData);
			jsonObject.add("responseJson", rootJson);
			response.getWriter().println(jsonObject);
		}

	}
}
