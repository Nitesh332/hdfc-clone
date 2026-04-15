package com.hdfcbank.pws.core.servlets;

import static com.hdfcbank.pws.core.servlets.ContentFragmentServletData.CONTENT_FRAGMENT_RESOURCE_TYPE;

import java.io.IOException;
import java.util.Objects;

import javax.servlet.Servlet;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.hdfcbank.pws.core.services.CardsService;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "=Excel to Node Converter Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET,
		"sling.servlet.resourceTypes=" + CONTENT_FRAGMENT_RESOURCE_TYPE })
public class ContentFragmentServletData extends SlingAllMethodsServlet {
	static final String CONTENT_FRAGMENT_RESOURCE_TYPE = Literals.CONTENT_FRAGMENT_SERVLET;
	@Reference
	protected transient CardsService cardsService;
	@Reference
	transient HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
		try {
			response.setContentType("application/json");
			String path = request.getRequestPathInfo().getSuffix();
			if(Objects.nonNull(path)&&Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
				response.getWriter().println(cardsService.getCardsCFData(hdfcBankURLConfig.hdfcDamBaseUrl() + path));
			}
		} catch (RuntimeException e) {
			response.getWriter().println(e.getMessage());
		}
	}
}
