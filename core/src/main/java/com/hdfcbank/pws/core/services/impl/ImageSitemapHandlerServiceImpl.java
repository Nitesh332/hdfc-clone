package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;


import java.util.List;

import javax.jcr.Session;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.dam.api.Asset;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ImageSitemapHandlerService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = ImageSitemapHandlerService.class, immediate = true)
public class ImageSitemapHandlerServiceImpl implements ImageSitemapHandlerService {
	@Reference
	ResourceHelper resourceHelper;

	private final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Override
	public StringBuilder getImageSiteMapDetailsSearch(String domainName, String excludePath) {
		StringBuilder xmlStringBuffer = new StringBuilder();
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			xmlStringBuffer.append(
					"<urlset xmlns=\"https://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"https://www.google.com/schemas/sitemap-image/1.1\">");
			List<String> fetch = fetchAssetList(executeQuery("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE(["
					+ Literals.Sitemap.BASE_DAM_URL + "]) AND (s.[jcr:content/metadata/dc:format] LIKE '%image%')",
					session));
			xmlStringBuffer.append("<url>");
			xmlStringBuffer.append("<loc>").append(domainName).append("</loc>");
			for (String s : fetch) {
				Resource resource = resourceResolver.getResource(s);
				xmlStringBuffer.append("<image:image>");
				xmlStringBuffer.append("<image:loc>").append(domainName).append(resource.getPath()).append("</image:loc>");
				xmlStringBuffer.append("</image:image>");
			}
			xmlStringBuffer.append("</url>");
			xmlStringBuffer.append("</urlset>");
		} catch (RuntimeException e) {
			logger.error("Exception: {}", e.getMessage());

		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return xmlStringBuffer;
	}

	@Override
	public StringBuilder getPDFSiteMapDetail(String domainName, String excludePath) {
		StringBuilder xmlStringBuffer = new StringBuilder();
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			xmlStringBuffer.append("<urlset xmlns=\"https://www.sitemaps.org/schemas/sitemap/0.9\">");
			List<String> fetch = fetchAssetList(executeQuery("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE(["
					+ Literals.Sitemap.BASE_DAM_URL + "]) AND (s.[jcr:content/metadata/dc:format] LIKE '%pdf%')",
					session));

			for (String s : fetch) {
				xmlStringBuffer.append("<url>");
				Resource resource = resourceResolver.getResource(s);
				Asset asset = resource.adaptTo(Asset.class);
				asset.getMetadata(Literals.Sitemap.XMP_CREATE_DATE);
				xmlStringBuffer.append("<loc>").append(domainName).append(resource.getPath()).append("</loc>");
				if (asset.getMetadata().containsKey(Literals.Sitemap.XMP_CREATE_DATE)) {
					xmlStringBuffer.append("<lastmod>").append(asset.getMetadata(Literals.Sitemap.XMP_CREATE_DATE)).append("</lastmod>");
				}
				xmlStringBuffer.append("</url>");
			}
			xmlStringBuffer.append("</urlset>");
		} catch (RuntimeException  e) {
			logger.error("Exception: {}", e.getMessage());

		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return xmlStringBuffer;
	}

}
