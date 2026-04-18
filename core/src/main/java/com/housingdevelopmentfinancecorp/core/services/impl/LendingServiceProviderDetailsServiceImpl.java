package com.housingdevelopmentfinancecorp.core.services.impl;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.LendingServiceProviderDetailsService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = LendingServiceProviderDetailsService.class, immediate = true)
public class LendingServiceProviderDetailsServiceImpl implements LendingServiceProviderDetailsService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Override
	public JsonObject getData(String path) {


		Session session = null;
		ResourceResolver resourceResolver = null;
		JsonObject jsonObjectData = new JsonObject();
		JsonArray jsonArray = new JsonArray();

		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder queryBuilder = new StringBuilder();

			queryBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + path
					+ "]) and s.[providerTitle] is not null ORDER BY s.[providerTitle] ASC");
			logger.debug("LendingServiceProviderDetailsServiceImpl getData Query - {}", queryBuilder);

			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {

				JsonObject jsonObject = new JsonObject();
				Node node = nodeIterator.nextNode();

				if (node.hasProperty(HdfcHomeLoanConstants.PROVIDER_TITLE)) {
					jsonObject.addProperty(HdfcHomeLoanConstants.TITLE,
							node.getProperty(HdfcHomeLoanConstants.PROVIDER_TITLE).getString());
				} else {
					jsonObject.addProperty(HdfcHomeLoanConstants.TITLE, "");
				}

				if (node.hasProperty(HdfcHomeLoanConstants.PROVIDER_DESCRIPTION)) {
					jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION,
							node.getProperty(HdfcHomeLoanConstants.PROVIDER_DESCRIPTION).getString());
				} else {
					jsonObject.addProperty(HdfcHomeLoanConstants.DESCRIPTION, "");
				}

				jsonArray.add(jsonObject);
			}
			jsonObjectData.add("data", jsonArray);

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
		return jsonObjectData;

	}

}
