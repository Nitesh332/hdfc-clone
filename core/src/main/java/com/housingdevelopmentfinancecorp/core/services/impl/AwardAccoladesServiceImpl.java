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

import com.day.cq.commons.jcr.JcrConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.AwardAccoladesModel;
import com.housingdevelopmentfinancecorp.core.services.AwardsAccoladesService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = AwardsAccoladesService.class, immediate = true)
public class AwardAccoladesServiceImpl implements AwardsAccoladesService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Override

	public List<AwardAccoladesModel> getAwardAccoladesDetails(String searchPath,ResourceHelper resourceHelper, String ascDesc) {

		logger.debug("AwardAccoladesServiceImpl getAwardAccoladesDetailsSearchNode method starts :");
		Session session = null;
		ResourceResolver resourceResolver = null;
		List<AwardAccoladesModel> awardDetails = new ArrayList<>();

		if (!searchPath.equals("")) {

			try {
				resourceResolver = resourceHelper.getResourceResolver();
				session = resourceResolver.adaptTo(Session.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuilder queryStringBuilder = new StringBuilder();

				queryStringBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath
						+ "]) and awardTitle IS NOT NULL");
				if (ascDesc.equalsIgnoreCase("asc")) {
					queryStringBuilder.append(" order by s.[uploadDate] asc");
				} else {
					queryStringBuilder.append(" order by s.[uploadDate] desc");
				}
				logger.debug("Query for AwardAccoladesServiceImpl - getAwardAccoladesDetailsSearchNode: {}",
						queryStringBuilder);

				Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();

				while (nodeIterator.hasNext()) {

					Node node = nodeIterator.nextNode();
					AwardAccoladesModel awardAccoladesModel = new AwardAccoladesModel();
					awardAccoladesModel.setImagePath(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.IMAGE_PATH));
					awardAccoladesModel.setImagePath(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.IMAGE_PATH));
					awardAccoladesModel.setAwardTitle(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.AWARD_TITLE));
					awardAccoladesModel.setDescription(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.DESCRIPTION));
					awardAccoladesModel.setUploadDate(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.UPLOAD_DATE));
					awardAccoladesModel.setYear(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.YEAR));
					awardAccoladesModel.setExtraImagesPaths(CheckPropertyUtils.getMultiValue(node,"extraImagesPaths"));
					awardDetails.add(awardAccoladesModel);
				}

			} catch (RuntimeException | RepositoryException | LoginException e) {
				hdfcHomeLoanLoggerService.loggerException(e);
			} finally {
				if (resourceResolver != null && resourceResolver.isLive()) {
					resourceResolver.close();
				}
				if (session != null && session.isLive()) {
					session.logout();
				}
			}
		}
		logger.debug("AwardAccoladesServiceImpl - getAwardAccoladesDetailsSearchNode: awardDetails size - {}",
				awardDetails.size());
		logger.debug("AwardAccoladesServiceImpl getAwardAccoladesDetailsSearchNode method ends :");
		return awardDetails;
	}

	public String getDataValue(Node contentNode, String keyName) {
		try {
			if (contentNode.hasProperty(keyName)) {
				return contentNode.getProperty(keyName).getString().replace("<p>", "").replace("</p>", "").replace("<br>", "");
			}
		} catch (RepositoryException e) {
			logger.error("getDataValue: {}", e.getMessage());
		}
		return "";
	}

	@Override
	public List<AwardAccoladesModel> getAwardAccoladesYearDetail(String searchPath,
			ResourceHelper resourceHelper, String ascDesc) {

		logger.debug("AwardDetailsServiceImpl getAwardAccoladesYearDetailSearchNode method starts :");
		ResourceResolver resourceResolver = null;
		List<AwardAccoladesModel> awardYearDetails = new ArrayList<>();

		if (!searchPath.equals("")) {

			try {
				resourceResolver = resourceHelper.getResourceResolver();
				Session session = resourceResolver.adaptTo(Session.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuilder queryStringBuilder = new StringBuilder();

				queryStringBuilder
						.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([" + searchPath + "])");
				if (ascDesc.equalsIgnoreCase("asc")) {
					queryStringBuilder.append("order by s.[uploadDate] desc");
				} else {
					queryStringBuilder.append("order by s.[uploadDate] asc");
				}
				logger.debug("Query for AwardAccoladesServiceImpl - getAwardAccoladesYearDetailSearchNode : {}",
						queryStringBuilder);

				Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();

				while (nodeIterator.hasNext()) {
					Node node = nodeIterator.nextNode();
					AwardAccoladesModel awardsYearModel = new AwardAccoladesModel();
					Node cfnode = resourceResolver.getResource(node.getPath() + "/jcr:content").adaptTo(Node.class);
					String nodeName = node.getName().trim();
					String jcrDescription = "";
					if (cfnode.hasProperty(JcrConstants.JCR_DESCRIPTION)) {
						jcrDescription = cfnode.getProperty(JcrConstants.JCR_DESCRIPTION).getString().trim();
					}
					awardsYearModel.setYear(nodeName);
					awardsYearModel.setDescription(jcrDescription);
					awardYearDetails.add(awardsYearModel);
				}

			} catch (RuntimeException | LoginException | RepositoryException e) {
				hdfcHomeLoanLoggerService.loggerException(e);
			} finally {
				if (resourceResolver != null && resourceResolver.isLive()) {
					resourceResolver.close();
				}
			}
		}
		logger.debug("AwardAccoladesServiceImpl - getAwardAccoladesYearDetailSearchNode : awardDetails size - {}",
				awardYearDetails.size());
		logger.debug("AwardDetailsServiceImpl getAwardAccoladesYearDetailSearchNode method ends :");
		return awardYearDetails;

	}

}