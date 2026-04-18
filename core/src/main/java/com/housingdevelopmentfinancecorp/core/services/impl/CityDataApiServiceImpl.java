package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.CityDataApiModel;
import com.housingdevelopmentfinancecorp.core.services.CityDataApiService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = CityDataApiService.class, immediate = true)
public class CityDataApiServiceImpl implements CityDataApiService {

	private final Logger logger = LoggerFactory.getLogger(CityDataApiServiceImpl.class);

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Override
	public List<CityDataApiModel> getCityData(String searchPath) {

		logger.debug("CityDataApiServiceImpl - getCityData method starts:");
		List<CityDataApiModel> cityData = new ArrayList<>();
		Session session = null;
		ResourceResolver resourceResolver = null;

		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			QueryManager queryManager = null;
			queryManager = session.getWorkspace().getQueryManager();

			StringBuilder queryBuilder = new StringBuilder();
			queryBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath
					+ "])and contains(s.*, 'master')");
			logger.debug("SQL QUERY - getCityData- {} ", queryBuilder);
			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {
				Node node = nodeIterator.nextNode();
				CityDataApiModel cityDataApiModel = new CityDataApiModel();
				if (node.hasProperty(HdfcHomeLoanConstants.ENTER_AUTCION_CITY_NAME)) {
					Value[] listItemvalues = node.getProperty(HdfcHomeLoanConstants.ENTER_AUTCION_CITY_NAME)
							.getValues();
					List<String> itemValuesList = new ArrayList<>();
					for (int i = 0; i < listItemvalues.length; i++) {
						itemValuesList.add(listItemvalues[i].getString());
					}
					Collections.sort(itemValuesList);
					cityDataApiModel.setEnterAutcionCityName(itemValuesList);
				} else {
					cityDataApiModel.setEnterAutcionCityName(Collections.singletonList(""));
				}

				cityData.add(cityDataApiModel);
			}
		} catch (RuntimeException |RepositoryException|LoginException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}

		logger.debug("CityDataApiServiceImpl - getCityData method starts:");
		return cityData;
	}
}
