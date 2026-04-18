package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.List;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.CareerCurrentVaccanciesModel;
import com.housingdevelopmentfinancecorp.core.services.CareerCurrentVaccanciesDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = CareerCurrentVaccanciesDetailsService.class)
public class CareerCurrentVaccanciesDetailsServiceImpl implements CareerCurrentVaccanciesDetailsService {

	private final Logger logger = LoggerFactory.getLogger(CareerCurrentVaccanciesDetailsServiceImpl.class);

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Override
	public List<CareerCurrentVaccanciesModel> getCurrentVaccancies(ResourceHelper resourceHelper, String searchPath,
			int start, int end) {

		logger.debug("CareerCurrentVaccanciesDetailsServiceImpl - getCurrentVaccancies starts:");
		ResourceResolver resourceResolver = null;
		List<CareerCurrentVaccanciesModel> careerCurrentVaccanciesModelArrayList = new ArrayList<>();
		Session session = null;

		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder stringBuilder = new StringBuilder();
			stringBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath + "])");
			stringBuilder.append("order by s.[uploadDate] desc");
			logger.debug("SQL QUERY - getCurrentVaccancies- {} ", stringBuilder);
			Query query = queryManager.createQuery(stringBuilder.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();

			NodeIterator nodeIterator = queryResult.getNodes();
			while (nodeIterator.hasNext()) {
				Node masterNode = nodeIterator.nextNode();
				if (masterNode.getPath().contains("/jcr:content/data/master")) {
					CareerCurrentVaccanciesModel careerCurrentVaccanciesModel = new CareerCurrentVaccanciesModel();

					careerCurrentVaccanciesModel.setTitle(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.TITLE));
					careerCurrentVaccanciesModel.setImageAltText(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.IMAGE_ALT_TEXT));
					careerCurrentVaccanciesModel.setCallToActionLink(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.CALL_TO_ACTION_LINK));
					careerCurrentVaccanciesModel.setCallToActionText(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.CALL_TO_ACTION_TEXT));
					careerCurrentVaccanciesModel.setDescription(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.DESCRIPTION));
					careerCurrentVaccanciesModel.setAltTitle(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.ALT_TITLE));
					careerCurrentVaccanciesModel.setAltDescription(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.ALT_DESCRIPTION));
					careerCurrentVaccanciesModel.setId(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.ID));
					careerCurrentVaccanciesModel.setUploadDate(CheckPropertyUtils.getDataValue(masterNode,HdfcHomeLoanConstants.UPLOAD_DATE));
					careerCurrentVaccanciesModel.setJobProfiles(CheckPropertyUtils.getMultiValue(masterNode,HdfcHomeLoanConstants.JOB_PROFILES));
					careerCurrentVaccanciesModelArrayList.add(careerCurrentVaccanciesModel);
				}
			}

		} catch ( LoginException|RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		logger.debug("CareerCurrentVaccanciesDetailsService size - {}", careerCurrentVaccanciesModelArrayList.size());
		logger.debug("CareerCurrentVaccanciesDetailsServiceImpl - getCurrentVaccancies ends:");
		return careerCurrentVaccanciesModelArrayList;
	}

}
