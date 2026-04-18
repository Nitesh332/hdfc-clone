package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.HashMap;
import java.util.Map;

import javax.jcr.RepositoryException;
import javax.servlet.Servlet;
import javax.servlet.ServletException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.CountriesDataApiService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;

@Component(service = Servlet.class, immediate = true, property = {
		Constants.SERVICE_DESCRIPTION + "=Countries Data Servlet", "sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/hdfchome/countries/data/api", "sling.servlet.extensions=" + "json" })
public class CountriesDataApiServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private transient Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	private transient CountriesDataApiService countriesDataApiService;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		PrintWriter out = response.getWriter();
		response.setContentType("application/json");
		String[] s = request.getRequestPathInfo().getSelectors();
		String searchPath = "";
		Map<String, String> map = new HashMap<>();
		map.put("ourbranchs", "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/our-branch");
		map.put("nriinterimcountries",
				"/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/nri-interim-countries");
		searchPath = map.get(s[0]);

		try {
			out.println(countriesDataApiService.getCountriesData(searchPath));

		} catch (LoginException | RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("Countries Data Api Servlet method ends:");
	}

}
