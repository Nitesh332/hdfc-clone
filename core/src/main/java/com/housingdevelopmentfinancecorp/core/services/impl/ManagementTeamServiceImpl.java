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

import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.commons.lang.StringEscapeUtils;
import org.apache.http.osgi.services.HttpClientBuilderFactory;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.ManagementTeamModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ManagementTeamService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = ManagementTeamService.class, immediate = true)
public class ManagementTeamServiceImpl implements ManagementTeamService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	private HttpClientBuilderFactory httpClientBuilderFactory;

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	HdfcHomeLoanLoggerService loanLoggerService;

	@Override
	public List<ManagementTeamModel> getDataManagementTeamModel(String searchPath, String ascDesc)
			throws RepositoryException {

		logger.debug("ManagementTeamServiceImpl getDataManagementTeamModel method starts:");
		List<ManagementTeamModel> managementTeamModelList = new ArrayList<>();

		Session session = null;
		ResourceResolver resourceResolver = null;
		try {

			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder queryBuilder = new StringBuilder();

			queryBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath + "])");
			if (ascDesc.equalsIgnoreCase("asc")) {
				queryBuilder.append("order by s.[uploadDate] asc");
			} else {
				queryBuilder.append("order by s.[uploadDate] desc");
			}

			logger.debug("SQL Query - getDataManagementTeamModel - {}", queryBuilder);
			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {
				Node node = nodeIterator.nextNode();
				if (node.getPath().contains("/jcr:content/data/master")) {
					ManagementTeamModel managementTeamModel = new ManagementTeamModel();
					managementTeamModel.setCity(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.CITY));
					managementTeamModel.setCtaText(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.CTA_TEXT));
					managementTeamModel.setCtaLink(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.CTA_LINK));
					managementTeamModel.setFax(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.FAX));
					managementTeamModel.setManagementTeamMemberDescription(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMBER_DESCRIPTION));
					managementTeamModel.setManagementTeamMemberDesignation(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.MANAGEMENT_TEAM_MENBER_DESIGNATION));
					managementTeamModel.setManagementTeamMemberImage(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMBER_IMAGE));
					managementTeamModel.setMangementTeamMemberName(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMNBER_NAME));
					managementTeamModel.setTelephoneNumber(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.TELEPHONE_NUMBER));
					managementTeamModel.setManagementTeamMemberDepartment(CheckPropertyUtils.getEscapeUtilsValue(node,HdfcHomeLoanConstants.MANAGEMENT_TEAM_MEMBER_DEPARTMENT));
					if (node.hasProperty(HdfcHomeLoanConstants.UPLOAD_DATE)) {
						managementTeamModel.setUploadDate(StringEscapeUtils.escapeHtml(
								node.getProperty(HdfcHomeLoanConstants.UPLOAD_DATE).getString().substring(0, 10)));
					} else {
						managementTeamModel.setUploadDate("");
					}
					managementTeamModelList.add(managementTeamModel);
				}
			}
		} catch (LoginException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}

		logger.debug("ManagementTeamServiceImpl getDataManagementTeamModel method ends:");
		return managementTeamModelList;
	}
}
