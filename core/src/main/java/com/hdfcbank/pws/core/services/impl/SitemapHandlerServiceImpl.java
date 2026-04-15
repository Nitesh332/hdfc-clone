package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.checkNodeProperty;
import static com.hdfcbank.pws.core.utils.GlobalUtil.formatURL;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Objects;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.wcm.api.NameConstants;
import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.SitemapHandlerService;

@Component(service = SitemapHandlerService.class, immediate = true)
public class SitemapHandlerServiceImpl implements SitemapHandlerService {
	private static final Logger logger = LoggerFactory.getLogger(SitemapHandlerServiceImpl.class);
	private final SimpleDateFormat dateFormat;
	private static final String ENGLISH_LANGUAGE = "english";

	public SitemapHandlerServiceImpl() {
		this.dateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ssXXX");
	}

	@Reference
	private ResourceHelper resourceHelper;
	@Reference
	MoxVedaConfig moxVedaConfig;
	@Reference
	HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	public StringBuilder getXMLData(SlingHttpServletRequest request, String pdpNodePath, String domainName,
			String language) {
		ResourceResolver resourceResolver = request.getResourceResolver();
		PageManager pageManager = resourceResolver.adaptTo(PageManager.class);
		Page pdpCurrentPage = pageManager.getPage(pdpNodePath.replace(language, ""));
		StringBuilder xmlStringBuilder = new StringBuilder();

		xmlStringBuilder.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");
		if (isValueInJsonArray(moxVedaConfig.getLanguages(), language.replace(HdfcPwsConstants.FORWARD_SLASH, ""))) {
			getPdpPageUrls(pdpCurrentPage, xmlStringBuilder, domainName, pdpNodePath, language.replace(HdfcPwsConstants.FORWARD_SLASH, ""));
		}
		xmlStringBuilder.append("</urlset>");

		return xmlStringBuilder;
	}
	@SuppressWarnings("java:S3776")
	@Override
	public void getPdpPageUrls(Page pdpCurrentPage, StringBuilder xmlStringBuffer, String domainName,
			String pdpNodePath, String language) {
		if (Objects.isNull(pdpCurrentPage)) {
			return;
		}
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			Resource resource = pdpCurrentPage.getContentResource();
			String contentPath = resource.getPath();
			String lastModifiedDate = getLastModifiedDate(session, contentPath);
			String changeFrequency = getNodeProperty(session, contentPath, "frequency", "weekly");
			String pagePriority = getNodeProperty(session, contentPath, "priority", "0.8");

			String excludePage = getNodeProperty(session, contentPath, "excludePage", "");
			String pageUrl = pdpCurrentPage.getPath();
			if (pageUrl.equals("/content/hdfcbankpws/in/en/personal-banking")) {
				pageUrl = "";
			} else {
				pageUrl = pdpCurrentPage.getPath();
			}
			if (excludePage.isEmpty() || excludePage.equalsIgnoreCase("false")) {
				addUrlEntry(xmlStringBuffer, domainName, formatPagePath(pageUrl, language), lastModifiedDate,
						changeFrequency, pagePriority);
			}
			Workspace workspace = session.getWorkspace();
			QueryManager queryManager = workspace.getQueryManager();
			String queryString = "SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE(["
					+ pdpCurrentPage.getPath() + "]) AND (s.excludePage IS NULL OR s.excludePage = false)";
			if (isLanguages(moxVedaConfig.getLanguages(), language)) {
				queryString = "SELECT * FROM [cq:PageContent] AS s WHERE ISDESCENDANTNODE([" + pdpCurrentPage.getPath()
						+ "]) AND (s.excludePage IS NULL OR s.excludePage = false) AND (s.enableTranslation IS NOT NULL AND s.enableTranslation = true)";
			}

			logger.info("sitemap : queryString {}",queryString);
			Query query = queryManager.createQuery(queryString, Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {
				Node node = nodeIterator.nextNode();
				Node parentNode = node.getParent();
				String pagePath = parentNode.getPath();
				if (!pagePath.equals(pdpCurrentPage.getPath())) {
					String contentLastModifiedDate = getLastModifiedDate(session, node.getPath());
					if (isPageExcluded(node, language)) {
						continue;
					}
					String freq = checkNodeProperty(node, "frequency");
					freq = freq.isEmpty() ? "weekly" : freq;
					String priority = checkNodeProperty(node, "priority");
					priority = priority.isEmpty() ? "0.8" : priority;
					addUrlEntry(xmlStringBuffer, domainName, formatPagePath(pagePath, language) ,
							contentLastModifiedDate, freq, priority);
				}
			}
		} catch (RepositoryException e) {
			logger.error("Error retrieving PDP page URLs: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
	}

	@Override
	public boolean checkLanguages(String valueToCheck) {
		boolean containsValue = false;
		if (!valueToCheck.isEmpty()) {
			for (JsonElement element : moxVedaConfig.getLanguages()) {
				if (element.getAsString().equals(valueToCheck)) {
					containsValue = true;
					break;
				}
			}
		}
		return containsValue; // Value not found

	}

	private String getLastModifiedDate(Session session, String path) throws RepositoryException {
		Node node = session.getNode(path);
		Property property = node.getProperty(NameConstants.PN_PAGE_LAST_MOD);
		Calendar calendar = property.getDate();
		return dateFormat.format(calendar.getTime());
	}

	public String getNodeProperty(Session session, String path, String propertyName, String defaultValue)
			throws RepositoryException {
		return session.getNode(path).hasProperty(propertyName)
				? session.getNode(path).getProperty(propertyName).getString()
				: defaultValue;
	}

	public boolean isPageExcluded(Node contentNode, String language) throws RepositoryException {
		return "true".equalsIgnoreCase(checkNodeProperty(contentNode, "excludePage")) || (!ENGLISH_LANGUAGE.equals(language)
				&& "false".equalsIgnoreCase(checkNodeProperty(contentNode, "enableTranslation")));
	}

	public String formatPagePath(String pagePath, String language) {
		String formattedPath = formatURL(hdfcBankURLConfig.getInnerPagePath(), pagePath, "");
		logger.info("sitemap : formattedPath {}",formattedPath);
		if (language == null || language.isEmpty() || ENGLISH_LANGUAGE.equalsIgnoreCase(language)) {
			return formattedPath;
		}

		if (formattedPath.isEmpty()) {
			return HdfcPwsConstants.FORWARD_SLASH + language + "/";
		}

		return HdfcPwsConstants.FORWARD_SLASH + language + formattedPath;
	}

	private void addUrlEntry(StringBuilder xmlStringBuffer, String domainName, String pagePath, String lastModifiedDate,
			String changeFrequency, String priority) {
		logger.info("sitemap : addUrlEntry method");
		logger.info("sitemap : addUrlEntry pagePath {}",pagePath);
		logger.info("sitemap : addUrlEntry domainName {}",domainName);
		xmlStringBuffer.append(Literals.Response.URL_LOC).append(domainName).append(pagePath)
				.append(Literals.Response.LOC).append("<changefreq>").append(changeFrequency).append("</changefreq>")
				.append("<priority>").append(priority).append("</priority>").append("<lastmod>")
				.append(lastModifiedDate).append("</lastmod>").append("</url>");
	}

	public boolean isValueInJsonArray(JsonArray jsonArray, String valueToCheck) {
		boolean containsValue = false;
		if (!valueToCheck.isEmpty()) {
			for (JsonElement element : jsonArray) {
				if (element.getAsString().equals(valueToCheck)) {
					containsValue = true;
					break;
				}
			}
		} else {
			containsValue = true;
		}

		return containsValue; // Value not found
	}

	public boolean isLanguages(JsonArray jsonArray, String valueToCheck) {
		boolean containsValue = false;
		if (!valueToCheck.isEmpty()) {
			for (JsonElement element : jsonArray) {
				if (element.getAsString().equals(valueToCheck)) {
					containsValue = true;
					break;
				}
			}
		}
		return containsValue; // Value not found
	}

}
