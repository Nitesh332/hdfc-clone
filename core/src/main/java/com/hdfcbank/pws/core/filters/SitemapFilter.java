package com.hdfcbank.pws.core.filters;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletResponse;

import com.hdfcbank.pws.core.config.CanonicalUrlConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.engine.EngineConstants;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.SitemapHandlerService;

@Component(service = Filter.class, property = { Constants.SERVICE_DESCRIPTION + "=PWS Page Sitemap",
		EngineConstants.SLING_FILTER_SCOPE + "=" + EngineConstants.FILTER_SCOPE_REQUEST,
		Constants.SERVICE_RANKING + ":Integer=-400", "sling.filter.extensions=xml", EngineConstants.SLING_FILTER_PATTERN
				+ "=" + "/content/hdfcbankpws/in/en/(?!main-sitemap\\.xml$).*sitemap\\.xml" })
public class SitemapFilter implements Filter {
	private static final Logger logger = LoggerFactory.getLogger(SitemapFilter.class);

	@Reference
	private SitemapHandlerService sitemapHandler;

	@Reference
	private MoxVedaConfig moxVedaConfig;

	@Reference
	CanonicalUrlConfig canonicalUrlConfig;

	@Override
	public void init(FilterConfig filterConfig) throws ServletException {
		// Initialization logic if needed
	}

	@Override
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
			throws IOException, ServletException {
		SlingHttpServletRequest slingRequest = (SlingHttpServletRequest) request;
		String extension = slingRequest.getRequestPathInfo().getExtension();
		String reqURL = slingRequest.getRequestURI();
		String domainName = canonicalUrlConfig.getDomain();
		if ("xml".equals(extension) && reqURL.contains("sitemap.xml")) {
			handleSitemapRequest(request, response, chain, domainName);
		} else {
			chain.doFilter(request, response);
		}
	}

	private void handleSitemapRequest(ServletRequest request, ServletResponse response, FilterChain chain,
			String domainName) throws IOException, ServletException {
		SlingHttpServletRequest slingRequest = (SlingHttpServletRequest) request;
		String pathInfo = slingRequest.getPathInfo();
		String pdpNodePath = pathInfo.substring(0, pathInfo.lastIndexOf("."));
		String[] parts = pdpNodePath.split(HdfcPwsConstants.FORWARD_SLASH);
		String lastSegment = parts[parts.length - 1];
		pdpNodePath = pdpNodePath.replace(lastSegment, "");

		String language = extractLanguage(lastSegment);

		if (!language.isEmpty() && !sitemapHandler.checkLanguages(language)) {
			chain.doFilter(request, response);
		} else {
			logger.debug("trimPathInfo {}", pdpNodePath);
			StringBuilder xmlString = sitemapHandler.getXMLData(slingRequest, pdpNodePath, domainName, language);

			response.setContentType("application/xml");
			try (PrintWriter out = response.getWriter()) {
				out.println(xmlString);
			}
		}
	}

	private String extractLanguage(String lastSegment) {
		return lastSegment.contains("-") ? lastSegment.split("-")[0] : "";
	}

	@Override
	public void destroy() {
		// Cleanup logic if needed
	}
}