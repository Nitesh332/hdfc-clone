package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.List;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.day.cq.dam.api.DamConstants;
import com.day.crx.JcrConstants;
import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.models.TestimonialModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.TestimonialDetailsService;

@Component(service = TestimonialDetailsService.class, immediate = true)
public class TestimonialDetailsServiceImpl implements TestimonialDetailsService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	HdfcHomeLoanLoggerService loanLoggerService;

	@Override
	public List<TestimonialModel> getTestimonialDetailsService(String searchPath, ResourceHelper resourceHelper,
			String ascDesc, String uploadDate) {

		logger.debug("TestimonialDetailsServiceImpl getHeaderLoanProductDetails method starts :");
		List<TestimonialModel> testimonialModelsList = new ArrayList<>();
		Session session = null;
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);

			QueryManager queryManager = session.getWorkspace().getQueryManager();
			StringBuilder queryBuilder = new StringBuilder();
			String data = constantsData(uploadDate);

			queryBuilder.append("SELECT * FROM [" + data + "] AS s WHERE ISDESCENDANTNODE([" + searchPath + "])");

			if (ascDesc.equalsIgnoreCase("asc")) {
				queryBuilder.append("order by s.[jcr:created] desc");
			} else if (ascDesc.equalsIgnoreCase("desc")) {
				queryBuilder.append("order by s.[jcr:created] asc");
			} else if (uploadDate.equals("desc")) {
				queryBuilder.append("and contains(s.*, 'master')order by s.[uploadDate] desc");
			} else if (uploadDate.equals("asc")) {
				queryBuilder.append("and contains(s.*, 'master')order by s.[uploadDate] asc");
			}

			logger.debug("SQL QUERY - {}", queryBuilder);

			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {

				Node node = nodeIterator.nextNode();
				Node nodeData = null;
				if (uploadDate.isEmpty() || !ascDesc.isEmpty()) {
					nodeData = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master")
							.adaptTo(Node.class);
				} else {
					nodeData = node;
				}
				TestimonialModel testimonialModel = new TestimonialModel();

				testimonialModel.setId(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.ID));
				testimonialModel.setTitle(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.TITLE));
				testimonialModel.setDescription(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.DESCRIPTION));
				testimonialModel.setAltDescription(CheckPropertyUtils.getDataValue(nodeData,HdfcHomeLoanConstants.ALT_DESCRIPTION));
				testimonialModel.setImagePath(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.IMAGE_PATH));
				testimonialModel.setAltTitle(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.ALT_TITLE));
				testimonialModel.setImageAltText(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.IMAGE_ALT_TEXT));
				testimonialModel.setCity(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.CITY));
				testimonialModel.setFax(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.FAX));
				testimonialModel.setManagementTeamMemberDescription(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MANAGEMENTTEAMMEMBERDESCRIPTION));
				testimonialModel.setManagementTeamMemberDesignation(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MANAGEMENTTEAMMEMBERDESIGNATION));
				testimonialModel.setMangementTeamMemberName(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MANGEMENTTEAMMEMBERNAME));
				testimonialModel.setTelephoneNumber(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.TELEPHONENUMBER));
				testimonialModel.setManagementTeamMemberImage(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MANAGEMENTTEAMMEMBERIMAGE));
				testimonialModel.setMemberid(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.MEMBERID));
				testimonialModel.setCallToActionLink(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.CALL_TO_ACTION_LINK));
				testimonialModel.setCallToActionText(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.CALL_TO_ACTION_TEXT));
				testimonialModel.setCtaLink(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.CTA_LINK));
				testimonialModel.setCtaText(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.CTA_TEXT));
				testimonialModel.setUploadDate(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.UPLOAD_DATE));
				testimonialModel.setRating(CheckPropertyUtils.getEscapeUtilsValue(nodeData,HdfcHomeLoanConstants.RATING));
				testimonialModelsList.add(testimonialModel);
			}

		} catch (LoginException |RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}  finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		logger.debug("testimonialModelsList size - {}", testimonialModelsList.size());
		logger.debug("TestimonialDetailsServiceImpl getHeaderLoanProductDetails method ends :");
		return testimonialModelsList;
	}
	public String constantsData(String uploadDate){
		if (!uploadDate.isEmpty()) {
			return JcrConstants.NT_UNSTRUCTURED;
		} else {
			return DamConstants.NT_DAM_ASSET;
		}
	}

}
