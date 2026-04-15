package com.hdfcbank.pws.core.servlets;

import static com.hdfcbank.pws.core.servlets.CategorySubCategoryFaqServlet.FAQ_CATEGORY_RESOURCE_TYPE;

import java.io.IOException;
import java.util.Objects;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.hdfcbank.pws.core.services.DynamicFAQService;

@Component(service = Servlet.class, property = {
		ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
		ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + FAQ_CATEGORY_RESOURCE_TYPE, "sling.servlet.extensions=json" })
public class CategorySubCategoryFaqServlet extends SlingAllMethodsServlet {
	static final String FAQ_CATEGORY_RESOURCE_TYPE = Literals.FAQ_CATEGORY_SERVLET;

	@Reference
	transient DynamicFAQService dynamicFAQService;
	@Reference
	transient HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		response.setContentType("application/json");
		String rootPath = request.getRequestPathInfo().getSuffix();
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.nonNull(rootPath)) {
			response.getWriter().println(dynamicFAQService.getFaqCategoryData(hdfcBankURLConfig.hdfcDamBaseUrl()+rootPath));
		}
	}
}
