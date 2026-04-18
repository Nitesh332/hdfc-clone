package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.RequestHandler;
import com.housingdevelopmentfinancecorp.core.services.ServiceRequestFactory;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "=HDFC LIFE Endpoint Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/hdfchome/data/hdfchome", "sling.servlet.extensions=" + "json" })
public class HdfcLifeEndpointServletHandler extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private transient Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ServiceRequestFactory serviceFactory;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {

		doPost(request, response);
	}

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {

		logger.debug("HdfcLifeEndpointServletHandler doPost method starts:");
		PrintWriter out = response.getWriter();
		response.setContentType(HdfcHomeLoanConstants.APPLICATION_JSON);
		JsonObject responseJson = null;

		try {

			String channelprovider = request.getResource().getValueMap().get("channelprovider").toString();
			String requestType = request.getResource().getValueMap().get("requestType").toString();
			logger.debug("HdfcLifeEndpointServletHandler doPost Request: {}", requestType);

			RequestHandler currentHandler = serviceFactory.getRequestHandler(channelprovider);
			if (requestType.equals(HttpConstants.METHOD_POST)) {
				responseJson = currentHandler.send(request, response);
			}

			if (requestType.equals(HttpConstants.METHOD_GET)) {
				responseJson = currentHandler.callGet(request, response);
			}
			response.setContentType("application/json");
			response.getWriter().println(responseJson);

		} catch (ServiceException serviceEx) {
			hdfcHomeLoanLoggerService.loggerException(serviceEx);
			out.println(serviceEx.getMessage());
		} catch (IllegalArgumentException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
			response.setContentType("application/json");
			response.getWriter().println(responseJson);
		}

		logger.debug("HdfcLifeEndpointServletHandler doPost method ends:");

	}
}
