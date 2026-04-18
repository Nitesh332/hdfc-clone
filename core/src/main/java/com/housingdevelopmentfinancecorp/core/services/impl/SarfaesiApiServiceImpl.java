package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.day.cq.dam.api.DamConstants;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.models.SarfaesiApiModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.SarfaesiApiService;

@Component(service = SarfaesiApiService.class, immediate = true)
public class SarfaesiApiServiceImpl implements SarfaesiApiService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());
	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Override
	public List<SarfaesiApiModel> getSarfaesiApiData(String city, String path) {

		logger.debug("SarfaesiApiServiceImpl getSarfaesiApiData Method Starts:");
		List<SarfaesiApiModel> sarfaesiApiModels = new ArrayList<>();
		Session session = null;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			QueryManager queryManager = null;
			queryManager = session.getWorkspace().getQueryManager();

			StringBuilder queryBuilder = new StringBuilder();
			queryBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + path
					+ "]) and s.[uploadDate] is not null order by s.[uploadDate] desc");
			logger.debug("SarfaesiApiServiceImpl getSarfaesiApiData Method - query - {}", queryBuilder);

			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			SarfaesiApiModel sarfaesiApiModel = null;
			while (nodeIterator.hasNext()) {
				sarfaesiApiModel = new SarfaesiApiModel();
				Node node = nodeIterator.nextNode();
				String urlPath = node.getParent().getParent().getPath();
				String cityName = node.getParent().getParent().getParent().getName();
				String name = "";
				String sorting = "";
				List<String> itemValuesList = new ArrayList<>();
				itemValuesList.add(sorting);
				Collections.sort(itemValuesList);

				if (node.hasProperty(DamConstants.DC_TITLE)) {
					String jcrdata = node.getProperty(DamConstants.DC_TITLE).getString();
					name = jcrdata;
				}
				if (node.hasProperty("sortingBy")) {
					String sortingBy = node.getProperty("sortingBy").getString();
					sorting = sortingBy;
				}
				if (cityName.equalsIgnoreCase(city) && !city.isEmpty()) {

					sarfaesiApiModel.setCityName(cityName);
					sarfaesiApiModel.setName(name);
					sarfaesiApiModel.setUrlPath(urlPath);
					sarfaesiApiModel.setSorting(sorting);
					sarfaesiApiModels.add(sarfaesiApiModel);
					logger.debug("SarfaesiApiService get cityName,name,urlPath");
				} else if (city.isEmpty()) {
					sarfaesiApiModel.setCityName(cityName);
					sarfaesiApiModel.setName(name);
					sarfaesiApiModel.setUrlPath(urlPath);
					sarfaesiApiModel.setSorting(sorting);
					sarfaesiApiModels.add(sarfaesiApiModel);
					logger.debug("SarfaesiApiService get cityName,name,urlPath if city null");
				}

			}

		} catch (RuntimeException | LoginException | RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		logger.debug("SarfaesiApiServiceImpl getSarfaesiApiData Method data size: {}", sarfaesiApiModels.size());
		logger.debug("SarfaesiApiServiceImpl getSarfaesiApiData Method Starts:");
		return sarfaesiApiModels;
	}
}
