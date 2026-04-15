package com.hdfcbank.pws.core.servlets;

import static com.hdfcbank.pws.core.servlets.DynamicFAQIServlet.DYANAMIC_FAQ_SERVLET_RESOURCE_TYPE;

import java.io.IOException;
import java.util.Objects;

import javax.servlet.Servlet;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.DynamicFAQService;

@Component(service = Servlet.class, property = {
		ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
		ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
		ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=" + DYANAMIC_FAQ_SERVLET_RESOURCE_TYPE,
		ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json" })
public class DynamicFAQIServlet extends SlingAllMethodsServlet {
	static final String DYANAMIC_FAQ_SERVLET_RESOURCE_TYPE = Literals.DYANAMIC_FAQ_SERVLET_SERVLET;
	@Reference
	transient DynamicFAQService dynamicFAQService;
	@Reference
	transient HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
		response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
		String[] value=request.getRequestPathInfo().getSelectors();
		String rootPath =request.getRequestPathInfo().getSuffix();
		String category = value[0];
		String subcategory = value[1];
		String mainPath = (rootPath + HdfcPwsConstants.FORWARD_SLASH +
				((category != null) ? (category + HdfcPwsConstants.FORWARD_SLASH) : "") +
				((subcategory != null) ? subcategory : ""));
		if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
			response.getWriter().println(dynamicFAQService.getDynamicFAQData(hdfcBankURLConfig.hdfcDamBaseUrl()+mainPath));
		}
	}

}
