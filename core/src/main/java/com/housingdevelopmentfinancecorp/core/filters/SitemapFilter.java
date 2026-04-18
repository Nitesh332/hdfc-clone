package com.housingdevelopmentfinancecorp.core.filters;

import java.io.IOException;
import java.io.PrintWriter;

import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.engine.EngineConstants;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.SitemapHandlerService;

@Component(service = Filter.class, property = { Constants.SERVICE_DESCRIPTION + "=Filter used to PDP SiteMap",
		EngineConstants.SLING_FILTER_SCOPE + "=" + EngineConstants.FILTER_SCOPE_REQUEST,
		Constants.SERVICE_RANKING + ":Integer=-400", "sling.filter.extensions=xml",
		EngineConstants.SLING_FILTER_PATTERN + "="
				+ "/content/housingdevelopmentfinancecorp/in/en/english-sitemap.*|/content/housingdevelopmentfinancecorp/in/en/marathi-sitemap.*|/content/housingdevelopmentfinancecorp/in/en/hindi-sitemap.*|/content/housingdevelopmentfinancecorp/in/en/telugu-sitemap.*|/content/housingdevelopmentfinancecorp/in/en/tamil-sitemap.*|/content/housingdevelopmentfinancecorp/in/en/kannada-sitemap.*|/content/housingdevelopmentfinancecorp/in/en/malayalam-sitemap.*" })
public class SitemapFilter implements Filter {
	Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	SitemapHandlerService sitemapHandler;

	@Override
	public void init(FilterConfig filterConfig) throws ServletException {
		// The init method is called by the container when the filter is first loaded.
		// It provides an opportunity to perform any initialization that the filter may need.
	}

	@Override
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
			throws IOException, ServletException {

		SlingHttpServletRequest slingRequest = (SlingHttpServletRequest) request;
		String extensionString = (slingRequest.getRequestPathInfo().getExtension() != null)
				? slingRequest.getRequestPathInfo().getExtension()
				: "";
		String reqURL = slingRequest.getRequestURI();

		String domainName = slingRequest.getRequestURL().toString().replace(slingRequest.getRequestURI(), "");

		if (extensionString.equals("xml") && reqURL.contains("-sitemap.xml") && !reqURL.contains("index-sitemap.xml")) {
			if (reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/english")
					|| reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/hindi")
					|| reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/marathi")
					|| reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/telugu")
					|| reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/tamil")
					|| reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/kannada")
					|| reqURL.startsWith("/content/housingdevelopmentfinancecorp/in/en/malayalam")) {
				String pathInfo = slingRequest.getPathInfo();
				String pdpNodePath = pathInfo.substring(0, pathInfo.lastIndexOf("-"));

				logger.debug("trimPathInfo {}", pdpNodePath);

				StringBuilder xmlStringBuilder = sitemapHandler.getXMLData(slingRequest, pdpNodePath, domainName);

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
		// The destroy method is called by the container when the filter is being removed from service,
		// providing an opportunity to release any resources or perform cleanup operations

	}
}
