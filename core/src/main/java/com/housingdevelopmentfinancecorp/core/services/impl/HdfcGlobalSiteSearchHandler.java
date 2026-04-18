package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.IOException;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import com.day.cq.commons.jcr.JcrConstants;
import org.apache.commons.lang.StringEscapeUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.apache.sling.api.servlets.HttpConstants;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.day.cq.search.PredicateConverter;
import com.day.cq.search.PredicateGroup;
import com.day.cq.search.Query;
import com.day.cq.search.QueryBuilder;
import com.day.cq.search.result.Hit;
import com.day.cq.search.result.SearchResult;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.RequestHandler;

@Component(service = RequestHandler.class, immediate = true)
public class HdfcGlobalSiteSearchHandler extends AbstractRequestHandler implements RequestHandler {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private QueryBuilder builder;

	@Reference
	ResourceResolverFactory resourceResolverFactory;

	@Override
	public String getHTTPMethod() {
		return HttpConstants.METHOD_POST;
	}

	@Override
	public String getMethodName() {
		return "sitesearch";
	}

	@Override
	public JsonObject send(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServiceException, IOException {
		logger.debug("GlobalSiteSearchHandler send Method start");
		JsonObject finalObject = new JsonObject();
		Map<String, Object> map = new HashMap<>();
		map.put(ResourceResolverFactory.SUBSERVICE, HdfcHomeLoanConstants.SUB_SERVICE);

		Session session = null;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
			session = resourceResolver.adaptTo(Session.class);

			Map<String, String> predicatesMap = new HashMap<>();

			if (request.getParameter(HdfcHomeLoanConstants.FULL_TEXT) != null) {
				predicatesMap.put(HdfcHomeLoanConstants.FULL_TEXT,
						request.getParameter(HdfcHomeLoanConstants.FULL_TEXT));
				predicatesMap.put("p.limit", "-1");
				predicatesMap.put("orderby", "@jcr:score");
				predicatesMap.put("orderby.sort", "desc");

				if (request.getParameter("path") != null) {
					predicatesMap.put("path", request.getParameter("path"));
					predicatesMap.put("type", JcrResourceConstants.CQ_PAGE);
				}
			}

			PredicateGroup predicates = PredicateConverter.createPredicates(predicatesMap);

			Query query = builder.createQuery(predicates, session);

			SearchResult queryResult = query.getResult();
			logger.debug("GET HITS: {}", queryResult.getHits());
			logger.debug("GET TOTAL MATCHES: {} ", queryResult.getTotalMatches());
			logger.debug("QUERY: {}" , queryResult.getQueryStatement());
			JsonArray jsonArray = new JsonArray();

			Map<String, String> checkDuplicate = new HashMap<>();

			for (Hit hit : queryResult.getHits()) {

				try {
					JsonObject jsonObject = new JsonObject();
					logger.debug("Hit - Get Path : {}", hit.getPath());

					if ((hit.getPath().contains(HdfcHomeLoanConstants.SLASH_CONTENT_BASE_PATH)&& hit.getPath().contains(HdfcHomeLoanConstants.SLASH_JCR_CONTENT))|| hit.getPath().startsWith(HdfcHomeLoanConstants.SLASH_CONTENT)) {
						String path = hit.getPath().split(HdfcHomeLoanConstants.SLASH_JCR_CONTENT)[0];
						if (!checkDuplicate.containsKey(path)) {
							checkDuplicate.put(path, path);

							Node baseNodePath = resourceResolver
									.getResource(path + HdfcHomeLoanConstants.SLASH_JCR_CONTENT).adaptTo(Node.class);

							String pageTitle = "";
							String jcrDescripton = "";
							if (baseNodePath.hasProperty(JcrConstants.JCR_TITLE)) {
								pageTitle = StringEscapeUtils.escapeHtml(
										baseNodePath.getProperty(JcrConstants.JCR_TITLE).getString());
								pageTitle = decodeResponseData(pageTitle);
							}
							if (baseNodePath.hasProperty(JcrConstants.JCR_DESCRIPTION)) {
								jcrDescripton = StringEscapeUtils.escapeHtml(
										baseNodePath.getProperty(JcrConstants.JCR_DESCRIPTION).getString());
								jcrDescripton = decodeResponseData(jcrDescripton);
							}

							jsonObject.addProperty("title", pageTitle);
							jsonObject.addProperty("description", jcrDescripton);
							jsonObject.addProperty("url", path);
							jsonArray.add(jsonObject);
						}
					}
				} catch (RuntimeException | RepositoryException e) {
					hdfcHomeLoanLoggerService.loggerException(e);
				}
			}
			finalObject.add("responseJson", jsonArray);
				Iterator<Resource> resources = queryResult.getResources();
				if (resources.hasNext()) {
					resources.next().getResourceResolver().close();
				}
			finalObject.add("responseJson", jsonArray);

			return finalObject;
		} catch (RuntimeException | LoginException  e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}

		logger.debug("GlobalSiteSearchHandler send Method End");

		return null;
	}

	private String decodeResponseData(String text) {
		logger.debug("GlobalSiteSearchHandler decodeResponseData Method Start");
		if (text == null) {
			return "";
		}
		text = text.replace("&lt;", "<").replace("&gt;", ">").replace("&apos;", "'").replace("&quot;", "\"")
				.replace("&amp;amp;", "&").replace("&amp;", "&").replace("&acirc;&euro;&trade;", "'");

		logger.debug("GlobalSiteSearchHandler decodeResponseDate method End");
		return text;
	}

}
