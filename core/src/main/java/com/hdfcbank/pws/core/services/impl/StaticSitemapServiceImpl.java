package com.hdfcbank.pws.core.services.impl;

import java.text.SimpleDateFormat;
import java.util.Objects;

import javax.jcr.Session;

import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.StaticSitemapService;

@Component(service = StaticSitemapService.class, immediate = true)
public class StaticSitemapServiceImpl implements StaticSitemapService {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	public
	ResourceHelper resourceHelper;

	@SuppressWarnings({"java:S1141","java:S3776"})
	@Override
	public JsonArray getSitemapDetails(String[] pages, String requestDomain) {
		ResourceResolver resolver = null;
		Session session = null;
		try {
			resolver = resourceHelper.getResourceResolver();
			session = resolver.adaptTo(Session.class);
			PageManager pageManager = resolver.adaptTo(PageManager.class);
			JsonArray sitemapArr = new JsonArray();
			SimpleDateFormat sfd = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
			String basePath = Literals.BASEURL;

			for (String pageUrl : pages) {
				JsonObject pageData = new JsonObject();
				try {
					String pagePath = null;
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
						pagePath = Literals.BASEURL;
					}
					if (Objects.nonNull(pagePath)) {
						Page sitemapPage = pageManager.getPage(pagePath);
						pageData.addProperty(Literals.Sitemap.PAGE_URL, pageUrl);
						pageData.addProperty(Literals.Sitemap.LAST_MOD,
								sfd.format(sitemapPage.getLastModified().getTime()));
						pageData.addProperty(Literals.Sitemap.PRIORITY,
								sitemapPage.getProperties().containsKey("priority")
										? sitemapPage.getProperties().get("priority").toString()
										: "0.7");
					} else {
						pageData.addProperty(Literals.Sitemap.PAGE_URL, pageUrl);
						pageData.add(Literals.Sitemap.LAST_MOD, null);
						pageData.addProperty(Literals.Sitemap.PRIORITY, pageUrl.contains("/emi-store") ? "0.9" : "0.7");
					}
					sitemapArr.add(pageData);
				} catch (RuntimeException e) {
					logger.error("getSitemapDetails iterator {}", e.getMessage());
					pageData.addProperty(Literals.Sitemap.PAGE_URL, pageUrl);
					pageData.add(Literals.Sitemap.LAST_MOD, null);
					pageData.addProperty(Literals.Sitemap.PRIORITY, pageUrl.contains("/emi-store") ? "0.9" : "0.7");
					sitemapArr.add(pageData);
				}
			}
			return sitemapArr;
		} catch (RuntimeException e) {
			logger.error("getSitemapDetails {}", e.getMessage());
		} finally {
			if (session.isLive())
				session.logout();
			if (resolver.isLive())
				resolver.close();
		}
		return null;
	}
}
