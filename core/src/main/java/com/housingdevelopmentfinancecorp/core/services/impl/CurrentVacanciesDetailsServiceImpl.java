package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.List;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import org.apache.commons.lang.StringEscapeUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.CurrentVacanciesModel;
import com.housingdevelopmentfinancecorp.core.services.CurrentVacanciesDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = CurrentVacanciesDetailsService.class, immediate = true)
public class CurrentVacanciesDetailsServiceImpl implements CurrentVacanciesDetailsService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Override
	public List<CurrentVacanciesModel> getCurrentVacanciesDetailsService(String path, ResourceHelper resourceHelper,
			int start, int end) {

		logger.debug("CurrentVacanciesDetailsServiceImpl - getCurrentVacanciesDetailsService method starts:");
		List<CurrentVacanciesModel> currentVacanciesModels = new ArrayList<>();
		Session session = null;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder queryStringBuilder = new StringBuilder();
			queryStringBuilder.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([" + path + "]) ");
			logger.debug("SQL QUERY - getCurrentVacanciesDetailsService - {}", queryStringBuilder);
			Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);

			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			while (nodeIterator.hasNext()) {
				Node node = nodeIterator.nextNode();
				Node nodeData = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master")
						.adaptTo(Node.class);
				CurrentVacanciesModel currentVacanciesDetailsModel = new CurrentVacanciesModel();
				if (nodeData.hasNode(HdfcHomeLoanConstants.ALT_TITLE)) {
					currentVacanciesDetailsModel.setAltTitle(StringEscapeUtils
							.escapeHtml(node.getProperty(HdfcHomeLoanConstants.ALT_TITLE).getString()));
				} else {
					currentVacanciesDetailsModel.setAltTitle("");
				}
				if (nodeData.hasNode(HdfcHomeLoanConstants.TITLE)) {
					currentVacanciesDetailsModel.setTitle(
							StringEscapeUtils.escapeHtml(node.getProperty(HdfcHomeLoanConstants.TITLE).getString()));
				} else {
					currentVacanciesDetailsModel.setTitle("");
				}
				if (nodeData.hasNode(HdfcHomeLoanConstants.DESCRIPTION)) {
					currentVacanciesDetailsModel.setDescription(StringEscapeUtils
							.escapeHtml(node.getProperty(HdfcHomeLoanConstants.DESCRIPTION).getString()));
				} else {
					currentVacanciesDetailsModel.setDescription("");
				}

				currentVacanciesModels.add(currentVacanciesDetailsModel);
			}

		} catch (RuntimeException | RepositoryException |LoginException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}

		logger.debug("CurrentVacanciesDetailsServiceImpl - getCurrentVacanciesDetailsService method starts:");
		return currentVacanciesModels;
	}
}
