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
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.BranchLocatorModel;
import com.housingdevelopmentfinancecorp.core.services.BranchLocatorDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = BranchLocatorDetailsService.class, immediate = true)
public class BranchLocatorDetailsServiceImpl implements BranchLocatorDetailsService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	HdfcHomeLoanLoggerService loanLoggerService;


	@Override
	public List<BranchLocatorModel> getBranchLocatorDetailsService(String path, ResourceHelper resourceHelper) {

		List<BranchLocatorModel> branchLocatorModelsList = new ArrayList<>();
		Session session = null;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder queryBuilder = new StringBuilder();

			queryBuilder.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([" + path
					+ "]) order by s.[jcr:created] desc");
			logger.debug("SQL QUERY -getBranchLocatorDetailsService method - {}", queryBuilder);

			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);

			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {
				Node node = nodeIterator.nextNode();
				Node nodeData = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master")
						.adaptTo(Node.class);
				BranchLocatorModel branchLocatorModel = new BranchLocatorModel();
				branchLocatorModel.setTitle(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.TITLE_DATA));
				branchLocatorModel.setCity(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.CITY_DATA));
				branchLocatorModel.setTelephone(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.TELEPHONE));
				branchLocatorModel.setEmail(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.EMAIL));
				branchLocatorModel.setLatitude(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.LATITUDE));
				branchLocatorModel.setLongitude(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.LONGITUDE));
				branchLocatorModel.setMainBranch(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.MAIN_BRANCH));
				branchLocatorModel.setPincode(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.PINCODE));
				branchLocatorModel.setDistrict(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.DISTRICT));
				branchLocatorModel.setState(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.STATE));
				branchLocatorModel.setCountry(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.COUNTRY));
				branchLocatorModel.setType(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.TYPE));
				branchLocatorModel.setWorkingHours(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.WORKING_HOURS));
				branchLocatorModel.setFieldBranchCode(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.FIELD_BRANCH_CODE));
				branchLocatorModel.setAddress(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.ADDRESS));
				branchLocatorModel.setBranchUrl(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.BRANCHURL));
				branchLocatorModel.setBranchDisclaimer(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.BRANCHDISCLAIMER));
				branchLocatorModel.setPagePath(CheckPropertyUtils.getDataValue(nodeData,"pagePath"));
				branchLocatorModelsList.add(branchLocatorModel);
			}
		} catch (RuntimeException | LoginException|RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}

		logger.debug("branchLocatorModels size - {}", branchLocatorModelsList.size());
		return branchLocatorModelsList;

	}

}
