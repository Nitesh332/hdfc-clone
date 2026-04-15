package com.hdfcbank.pws.core.servlets;

import static com.hdfcbank.pws.core.servlets.CreateContentFragmentServlet.CREATE_CONTENT_FRAGMENT_RESOURCE_TYPE;

import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.util.Objects;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.servlet.Servlet;

import com.google.gson.JsonArray;


import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.commons.io.FilenameUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.day.cq.wcm.api.NameConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.CreateContentFragmentService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;

@Component(service = Servlet.class, property = {
		ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
		ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + CREATE_CONTENT_FRAGMENT_RESOURCE_TYPE, "sling.servlet.extensions=json" })
public class CreateContentFragmentServlet extends SlingAllMethodsServlet {
	static final String CREATE_CONTENT_FRAGMENT_RESOURCE_TYPE = Literals.CREATE_CONTENT_FRAGMENT_SERVLET;
	@Reference
	transient CreateContentFragmentService createContentFragmentService;

	@Reference
	transient ResourceHelper resourceHelper;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
		PrintWriter out = response.getWriter();
		response.setContentType("application/json");
		JsonObject jsonResponse = new JsonObject();
		InputStream inputStream = request.getRequestParameter("csv").getInputStream();
		String fileName = request.getRequestParameter("csv").getFileName();
		String fileExtension = FilenameUtils.getExtension(fileName);
		if (fileExtension == null || !fileExtension.equalsIgnoreCase("csv")) {
			out.println("Error: Only .csv file is allowed.");
			return;
		}
		String rootPath = request.getParameter("rootPath");
		String modelContentFragmentPath = request.getParameter("contentFragmentModel");
		String propertyName = request.getParameter(NameConstants.PN_DT_NAME);
		String requestVariationsStr = request.getParameter("requestVariations");
		String category = request.getParameter("category");
		String subCategory = request.getParameter("subCategory");

			JsonArray responseArray = new JsonArray();
			CSVReader csvReader = new CSVReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));
			String requestValidation = validateValue(rootPath, modelContentFragmentPath, propertyName,
					requestVariationsStr);
			ResourceResolver resourceResolver = null;
			Session session = null;
			try {
				if (requestValidation.equalsIgnoreCase("true")) {
					boolean requestVariations = Boolean.parseBoolean(requestVariationsStr);
					resourceResolver = resourceHelper.getResourceResolver();
					session = resourceResolver.adaptTo(Session.class);
					if (Objects.nonNull(category)) {
						rootPath = createCategory(session, rootPath, category, subCategory);
					}
					responseArray = createContentFragmentService.storeCSVDataContentFragment(csvReader, rootPath,
							modelContentFragmentPath, propertyName, requestVariations);
				} else {
					out.println(requestValidation);
				}
			} catch (RepositoryException e) {
				jsonResponse.addProperty(Literals.RESPONSE, "Content Fragment Is Not Created !" + e.getMessage());
				out.println(jsonResponse);
			} finally {
				if (resourceResolver != null && resourceResolver.isLive()) {
					resourceResolver.close();
				}
				if (session != null && session.isLive()) {
					session.logout();
				}
			}
			if (responseArray.isEmpty()) {
				JsonObject jsonObject = new JsonObject();
				jsonObject.addProperty("ALL Content Fragment Is Created !", "true");
				responseArray.add(jsonObject);
				jsonResponse.add(Literals.RESPONSE, responseArray);
				out.println(jsonResponse);
			} else {
				jsonResponse.add(Literals.RESPONSE, responseArray);
				out.println(jsonResponse);
			}

	}

	static String validateValue(String rootPath, String modelContentFragmentPath, String propertyName,
			String requestVariationsStr) {
		if (isEmpty(rootPath)) {
			return "rootPath is empty";

		}
		if (isEmpty(modelContentFragmentPath)) {
			return "contentFragmentModel is empty";

		}
		if (isEmpty(propertyName)) {
			return "propertyName is empty";

		}
		if (isEmpty(requestVariationsStr)) {
			return "requestVariations is empty";
		}
		if (!isValidBoolean(requestVariationsStr)) {
			return "Invalid value for requestVariations";
		}
		return "true";
	}

	static boolean isEmpty(String value) {
		return value == null || value.trim().isEmpty();
	}

	static boolean isValidBoolean(String str) {
		return str != null && (str.equalsIgnoreCase("true") || str.equalsIgnoreCase("false"));
	}

	public static String createCategory(Session session, String rootPath, String category, String subCategory)
			throws RepositoryException {
		if (Objects.nonNull(session)) {
			Node rootNodeData = session.getNode(rootPath);
			Node folderNode;
			if (!category.isEmpty() && !rootNodeData.hasNode(category)) {
				folderNode = rootNodeData.addNode(category, JcrResourceConstants.NT_SLING_FOLDER);
				rootPath = folderNode.getPath();
			}
			if (rootNodeData.hasNode(category)) {
				Node subCategoryNode = session.getNode(rootPath + HdfcPwsConstants.FORWARD_SLASH + category);
				if (!subCategoryNode.hasNode(subCategory)) {
					subCategoryNode.addNode(subCategory, JcrResourceConstants.NT_SLING_FOLDER);
					rootPath = subCategoryNode.getPath();
				}
			}
			session.save();
		}
		return rootPath;
	}
}
