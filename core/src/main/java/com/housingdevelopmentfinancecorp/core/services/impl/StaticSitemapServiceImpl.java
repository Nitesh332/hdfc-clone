package com.housingdevelopmentfinancecorp.core.services.impl;

import java.text.SimpleDateFormat;
import java.util.Objects;

import javax.jcr.Session;

import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.StaticSitemapService;

@Component(service = StaticSitemapService.class, immediate = true)
public class StaticSitemapServiceImpl implements StaticSitemapService {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	ResourceHelper resourceHelper;

	@Override
	public JsonArray getSitemapDetails(String[] pages, String requestDomain) {
		ResourceResolver resolver = null;
		Session session = null;
		try {
			resolver = resourceHelper.getResourceResolver();
			session = resolver.adaptTo(Session.class);
			PageManager pageManager = resolver.adaptTo(PageManager.class);
			JsonArray sitemapArr = new JsonArray();
			SimpleDateFormat sfd = new SimpleDateFormat("yyyy-MM-dd");
			String basePath = HdfcHomeLoanConstants.BASEURL;
			for (String pageUrl : pages) {
				JsonObject pageData = new JsonObject();
				try {
					String pagePath = "";
					if (pageUrl.contains("/sitemap.xml")) {
						if (pageUrl.contains(requestDomain)) {
							pagePath = pageUrl.replace(requestDomain, basePath);
						}
						pagePath = pagePath.replace("/sitemap.xml", "");
					} else if (pageUrl.contains(".html")) {
						if (pageUrl.contains(requestDomain)) {
							pagePath = pageUrl.replace(requestDomain, basePath);
						}
						pagePath = pagePath.replace(".html", "");
					} else if (pageUrl.equalsIgnoreCase(requestDomain)) {
						pagePath = HdfcHomeLoanConstants.BASEURL;
					}
					if (Objects.nonNull(pagePath)) {
						Page sitemapPage = pageManager.getPage(pagePath);
						pageData.addProperty(HdfcHomeLoanConstants.PAGE_URL, pageUrl);
						pageData.addProperty(HdfcHomeLoanConstants.LAST_MOD,
								sfd.format(sitemapPage.getLastModified().getTime()));
						pageData.addProperty(HdfcHomeLoanConstants.PRIORITY,
								sitemapPage.getProperties().containsKey(HdfcHomeLoanConstants.PRIORITY)
										? sitemapPage.getProperties().get(HdfcHomeLoanConstants.PRIORITY).toString()
										: "0.7");
					} else {
						pageData.addProperty(HdfcHomeLoanConstants.PAGE_URL, pageUrl);
						pageData.add(HdfcHomeLoanConstants.LAST_MOD, null);
						pageData.addProperty(HdfcHomeLoanConstants.PRIORITY, "0.9");
					}
					sitemapArr.add(pageData);
				} catch (RuntimeException e) {
					logger.error("getSitemapDetails iterator :: {}" , e.getMessage());
					pageData.addProperty(HdfcHomeLoanConstants.PAGE_URL, pageUrl);
					pageData.add(HdfcHomeLoanConstants.LAST_MOD, null);
					pageData.addProperty(HdfcHomeLoanConstants.PRIORITY, "0.9");
					sitemapArr.add(pageData);
				}
			}
			return sitemapArr;
		} catch (RuntimeException | LoginException e) {
			logger.error("getSitemapDetails ::: {}", e.getMessage());
		} finally {
			if (session.isLive())
				session.logout();
			if (resolver.isLive())
				resolver.close();
		}
		return null;
	}
}
