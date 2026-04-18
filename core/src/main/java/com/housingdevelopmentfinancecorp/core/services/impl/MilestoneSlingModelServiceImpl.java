package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.List;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.commons.lang.StringEscapeUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.MilestoneModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.MilestoneSlingModelService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = MilestoneSlingModelService.class, immediate = true)
public class MilestoneSlingModelServiceImpl implements MilestoneSlingModelService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Override
	public List<MilestoneModel> getMilestoneModel(String searchPath, ResourceHelper resourceHelper, String ascDesc) {

		logger.debug("MilestoneSlingModelService - getMilestoneModel method starts:");
		List<MilestoneModel> milestoneModelsList = new ArrayList<>();
		Session session = null;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder queryBuffer = new StringBuilder();

			queryBuffer.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath
					+ "]) and contains(s.*, 'master')");
			if (ascDesc.equalsIgnoreCase("asc")) {
				queryBuffer.append("ORDER BY s.[yearId] asc");
			} else {
				queryBuffer.append("ORDER BY s.[yearId] desc");
			}
			Query query = queryManager.createQuery(queryBuffer.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			while (nodeIterator.hasNext()) {
				MilestoneModel milestoneModel = new MilestoneModel();
				Node nodeData = nodeIterator.nextNode();
				milestoneModel.setAboutDescription(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.ABOUT_DESCRIPTION));
				milestoneModel.setAboutYear(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.ABOUT_YEAR));
				milestoneModel.setAboutTitle(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.ABOUT_TITLE));
				milestoneModel.setMilestoneImage(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MILESTONE_IMAGE));
				milestoneModel.setMilestoneTitle(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MILESTONE_TITLE));
				milestoneModel.setMilestoneYear(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MILESTONE_YEAR));
				milestoneModel.setMilestoneDescription(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.MILESTONE_DESCRIPTION));
				milestoneModel.setMilestoneHiddenDescription(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.MILESTONE_HIDDEN_DESCRIPTION));
				milestoneModel.setReadMoreContent(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.READ_MORE_CONTENT));
				milestoneModel.setReadLessContent(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.READLESS_CONTENT));
				milestoneModel.setYearId(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.YEAR_ID));
				milestoneModel.setHistoryImage(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.HISTORY_IMAGE));
				if (nodeData.hasProperty(HdfcHomeLoanConstants.CHECK_FOR_LEFT_SIDE_BOUNCE)) {
					milestoneModel.setCheckForLeftSideBounce(Boolean.valueOf(StringEscapeUtils.escapeHtml(
							nodeData.getProperty(HdfcHomeLoanConstants.CHECK_FOR_LEFT_SIDE_BOUNCE).getString())));
				} else {
					milestoneModel.setCheckForLeftSideBounce(false);
				}
				milestoneModelsList.add(milestoneModel);
			}
		} catch (RuntimeException | LoginException |RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}

		logger.debug("MilestoneSlingModelService - getMilestoneModel method ends:");
		return milestoneModelsList;
	}
}
