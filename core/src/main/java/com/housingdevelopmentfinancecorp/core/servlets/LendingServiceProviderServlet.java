package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.util.Objects;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.commons.lang.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.services.LendingServiceProviderDetailsService;

/**
 * @author Naresh.Gounder
 *
 */

@Component(service = Servlet.class, property = { "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/hdfchome/data/lendingServiceProvider",
		"sling.servlet.extensions=" + "json" })
public class LendingServiceProviderServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private transient Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient LendingServiceProviderDetailsService lendingServiceProviderDetailsService;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {

		response.setContentType("application/json");
		String path = request.getParameter("path").trim();
		logger.debug("Lending Service Provider Request Path : {}:", path);
		JsonObject jsonResponseData = new JsonObject();

		if (StringUtils.isNotBlank(path)) {
			jsonResponseData = lendingServiceProviderDetailsService.getData(path);
		}

		if (Objects.nonNull(jsonResponseData)) {
			response.getWriter().println(jsonResponseData);
			response.setStatus(200);
		} else {
			logger.error("Error while getting Lending Service Provider Json Data.");
			response.setStatus(400);
		}

	}

}
