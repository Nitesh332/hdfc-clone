package com.hdfcbank.pws.core.filters;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;

import com.hdfcbank.pws.core.config.CanonicalUrlConfig;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.engine.EngineConstants;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.services.ImageSitemapHandlerService;

@Component(service = Filter.class, property = { Constants.SERVICE_DESCRIPTION + "=Filter used to PDP SiteMap",
		EngineConstants.SLING_FILTER_SCOPE + "=" + EngineConstants.FILTER_SCOPE_REQUEST,
		Constants.SERVICE_RANKING + ":Integer=-400", "sling.filter.extensions=xml",
		EngineConstants.SLING_FILTER_PATTERN + "=" + ".*/content/hdfcbankpws/in/en/.*image-sitemap\\.xml" })
public class ImageSitemapFilter implements Filter {
	Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	ImageSitemapHandlerService imageSitemapHandlerService;

	@Reference
	CanonicalUrlConfig canonicalUrlConfig;

	@Override
	public void init(FilterConfig filterConfig) throws ServletException {
		//test
	}

	@Override
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
			throws IOException, ServletException {

		SlingHttpServletRequest slingRequest = (SlingHttpServletRequest) request;
		String extensionString = (slingRequest.getRequestPathInfo().getExtension() != null)
				? slingRequest.getRequestPathInfo().getExtension()
				: "";
		String reqURL = slingRequest.getRequestURI();
		String domainName = canonicalUrlConfig.getDomain();
		if (extensionString.equals("xml") && reqURL.contains("image-sitemap")) {
			if (!reqURL.isEmpty()) {
				String pathInfo = slingRequest.getPathInfo();
				String pdpNodePath = pathInfo.substring(0, pathInfo.lastIndexOf(".")).replace("/sitemap", "");
				logger.debug("trimPathInfo {}", pdpNodePath);
				StringBuilder xmlStringBuilder = imageSitemapHandlerService.getImageSiteMapDetailsSearch(domainName,
						pdpNodePath);
				PrintWriter out = response.getWriter();
				response.setContentType("application/xml");
				out.println(xmlStringBuilder.toString());
			}
		} else {
			chain.doFilter(request, response);
		}
	}

	@Override
	public void destroy() {
		//test
	}
}
