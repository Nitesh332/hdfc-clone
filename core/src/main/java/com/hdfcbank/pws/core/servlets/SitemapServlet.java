package com.hdfcbank.pws.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.Calendar;
import java.util.Objects;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.StaticSitemapService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "= HDFC Sitemap",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes="+ Literals.SITEMAP_SERVLET, "sling.servlet.extensions=xml" })
@SuppressWarnings("java:S864")
public class SitemapServlet extends SlingAllMethodsServlet {
	private final transient Logger logger = LoggerFactory.getLogger(this.getClass());
	@Reference
	private transient StaticSitemapService staticSitemapService;

	private static final long serialVersionUID = 1L;
	private String domainPath = "";

	@Override
	protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServletException, IOException {
		StringBuffer xmlStringBuffer = new StringBuffer();
		try {
			domainPath = request.getScheme() + "://" + request.getServerName();
			ValueMap valueMap = Objects
					.requireNonNull(request.getResource().getChild("root/container/container/sitemapcomp"))
					.getValueMap();
			String isV1Sitemap = valueMap.get("enablevone", Literals.FALSE);
			String isSitemap = isV1Sitemap.equalsIgnoreCase("true") ? valueMap.get("issitemapvone", Literals.FALSE)
					: valueMap.get("issitemap", Literals.FALSE);

			String requestDomain = request.getRequestURL().toString().replace(request.getRequestURI(), "");
			String currentDate = getCurrentDate();

			if ("true".equalsIgnoreCase(isSitemap)) {
				xmlStringBuffer.append("<sitemapindex xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");
			} else {
				xmlStringBuffer.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");
			}

			if ("true".equalsIgnoreCase(isV1Sitemap)) {
				processV1Sitemap(request, xmlStringBuffer, currentDate, isSitemap, requestDomain);
			} else {
				processV2Sitemap(xmlStringBuffer, currentDate, isSitemap, valueMap);
			}

			if ("true".equalsIgnoreCase(isSitemap)) {
				xmlStringBuffer.append("</sitemapindex>");
			} else {
				xmlStringBuffer.append("</urlset>");
			}

			sendResponse(response, xmlStringBuffer);
		} catch (RuntimeException e) {
			handleError(response, e);
		}
	}

	private void processV1Sitemap(SlingHttpServletRequest request, StringBuffer xmlStringBuffer, String currentDate,
			String isSitemap, String requestDomain) {

		for (Resource resource : request.getResource().getChild("root/container/container/sitemapcomp/sitemaplist")
				.getChildren()) {
			ValueMap valueMap1 = resource.getValueMap();
			String siteMapData = valueMap1.get("sitemapurlsvone", "");
			String[] siteMapDataArray = siteMapData.split("\r?\n");
			String changeFreq = valueMap1.get("frequency", "").toLowerCase();
			String priority = valueMap1.get(Literals.Sitemap.PRIORITY, "0.7");

			if ("true".equalsIgnoreCase(valueMap1.get("prorityconfig", ""))) {
				JsonArray sitemapPageData = staticSitemapService.getSitemapDetails(siteMapDataArray, requestDomain);
				for (JsonElement eachData : sitemapPageData) {
					JsonObject pageData = eachData.getAsJsonObject();
					String lastMod = pageData.get("lastMod").isJsonNull() ? currentDate
							: pageData.get("lastMod").getAsString();
					xmlStringBuffer.append(getSitemapString(isSitemap, pageData.get("pageUrl").getAsString(), lastMod,
							changeFreq, pageData.get(Literals.Sitemap.PRIORITY).getAsString()));
				}
			} else {
				for (String eachDataString : siteMapDataArray) {
					xmlStringBuffer
							.append(getSitemapString(isSitemap, eachDataString, currentDate, changeFreq, priority));
				}
			}
		}
	}

	private void processV2Sitemap(StringBuffer xmlStringBuffer, String currentDate, String isSitemap,
			ValueMap valueMap) {
		String siteMapData = valueMap.get("sitemapurls", "");
		String lastModified = valueMap.get("lastmodified", Literals.FALSE).equalsIgnoreCase("true") ? currentDate : "";
		String changeFrequency = valueMap.get("changefrequency", Literals.FALSE).equalsIgnoreCase("true") ? "daily" : "";
		String priority = valueMap.get(Literals.Sitemap.PRIORITY, Literals.FALSE).equalsIgnoreCase("true") ? "0.9" : "";

		String[] siteMapDataArray = siteMapData.split("\r?\n");
		for (String eachDataString : siteMapDataArray) {
			xmlStringBuffer
					.append(getSitemapString(isSitemap, eachDataString, lastModified, changeFrequency, priority));
		}
	}

	private String getSitemapString(String isSitemap, String pageUrl, String lastMod, String frequency,String priority) {
		StringBuilder sitemapStr = new StringBuilder();
		String locationTag = "<loc>" + pageUrl + "</loc>";
		String lastModTag = (lastMod.isEmpty()) ? "" : ("<lastmod>" + lastMod + "</lastmod>");
		String changeFreqTag = (frequency.isEmpty()) ? "" : ("<changefreq>" + frequency + "</changefreq>");
		String priorityTag = isRootUrl(pageUrl, domainPath)
				? "<priority>1</priority>"
				: buildPriorityTag(priority);
		if ("true".equalsIgnoreCase(isSitemap)) {
			sitemapStr.append("<sitemap>").append(locationTag).append(lastModTag).append(changeFreqTag)
					.append(priorityTag).append("</sitemap>");
		} else {
			sitemapStr.append("<url>").append(locationTag).append(lastModTag).append(changeFreqTag).append(priorityTag)
					.append("</url>");
		}
		return sitemapStr.toString();
	}

	private String getCurrentDate() {
		Calendar calendar = Calendar.getInstance();
		String month = String.format("%02d", (calendar.get(Calendar.MONTH) + 1));
		String day = String.format("%02d", calendar.get(Calendar.DATE));
		return calendar.get(Calendar.YEAR) + "-" + month + "-" + day;
	}

	private void sendResponse(SlingHttpServletResponse response, StringBuffer xmlStringBuffer) throws IOException {
		PrintWriter out = response.getWriter();
		response.setContentType("application/xml");
		out.println(xmlStringBuffer);
	}

	private void handleError(SlingHttpServletResponse response, Exception e) throws IOException {
		logger.error("Exception : {}", e.getMessage());
		StringBuffer xmlStringBuffer = new StringBuffer();
		xmlStringBuffer.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");
		xmlStringBuffer.append("</urlset>");
		sendResponse(response, xmlStringBuffer);
	}
	private boolean isRootUrl(String pageUrl, String domainPath) {
		return pageUrl.equals(domainPath + HdfcPwsConstants.FORWARD_SLASH) || pageUrl.equals(domainPath);
	}

	private String buildPriorityTag(String priority) {
		return (priority.isEmpty()) ? "" : "<priority>" + priority + "</priority>";
	}
}
