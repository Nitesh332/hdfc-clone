package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.Serializable;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.day.cq.dam.api.DamConstants;
import com.housingdevelopmentfinancecorp.core.models.InvestorRelationsCategoryModel;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ResourceResolverFactory;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.Asset;
import com.day.cq.wcm.api.NameConstants;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.InvestorRelationDataService;

@Component(service = InvestorRelationDataService.class, immediate = true)
@SuppressWarnings({"squid:S3776","squid:S1192","squid:S1075","squid:S1066","squid:S2159","squid:S3923","squid:S1481","squid:S1141","squid:S2259","squid:S125","squid:S1168"})
public class InvestorRelationDetailsServiceImpl implements Serializable, InvestorRelationDataService, NameConstants, JcrConstants {

	private static final long serialVersionUID = 1L;

	private transient Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private transient HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	private transient ResourceResolverFactory resourceResolverFactory;

	private SimpleDateFormat sdformat = new SimpleDateFormat("yyyy-MM-dd");
	@Override
	public List<InvestorRelationsCategoryModel> getPDFDetailsService(String selector) {

		logger.debug("InvestorRelationDetailsServiceImpl getPdfData method starts:");
		//int j = 0;
		Map<String, Object> map = new HashMap<>();
		map.put(ResourceResolverFactory.SUBSERVICE, HdfcHomeLoanConstants.SUB_SERVICE);

		Session session = null;
		ResourceResolver resourceResolver = null;
		List<InvestorRelationsCategoryModel> investorRelationsCategoryModels = new ArrayList<>();
		try {
			resourceResolver = resourceResolverFactory.getServiceResourceResolver(map);
			logger.debug("InvestorRelationDetailsServiceImpl - getPdfData method Selector Path : {}", selector);
			session = resourceResolver.adaptTo(Session.class);

			String selectorPath = "";
			if (selector == null || selector.equals("")) {
				selectorPath = "/content/dam/housingdevelopmentfinancecorp/pdf";
			} else {
				selectorPath = "/content/dam/housingdevelopmentfinancecorp/pdf" + "/" + selector;
			}

			if (session.itemExists(selectorPath)) {

				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuilder queryStringBuilder = new StringBuilder();

				if (selectorPath.equals("/content/dam/housingdevelopmentfinancecorp/pdf")) {
					queryStringBuilder.append("SELECT parent.* FROM [dam:Asset] AS parent " + "WHERE ISDESCENDANTNODE( parent,'" + selectorPath + "')");
				} else {
					queryStringBuilder.append("SELECT parent.* FROM [dam:Asset] AS parent " + "WHERE ISDESCENDANTNODE( parent,'" + selectorPath + "')");
				}

				logger.debug("InvestorRelationDetailsServiceImpl - getPdfData method SQL Query : {}", queryStringBuilder);
				Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();

				while (nodeIterator.hasNext()) {
					try {
						InvestorRelationsCategoryModel investorRelationsCategoryModel=new InvestorRelationsCategoryModel();
						JsonObject pdfJsonObj = new JsonObject();
						Node pdfJcrNode = nodeIterator.nextNode();
						Node pdfNode = pdfJcrNode.getParent();
						Node levelNode = pdfNode;
						Map<String, String > categoryDetailMap = new LinkedHashMap<>();
						for (int i = 2; i < pdfNode.getDepth() - 2; i++) {
							categoryDetailMap.put ("level" + (i - 1),levelNode.getName());
							levelNode = levelNode.getParent();
						}
						investorRelationsCategoryModel.setLevel(categoryDetailMap);
						Resource resource = resourceResolver.getResource(pdfJcrNode.getPath());
						if (!Objects.isNull(resource)) {
							Asset asset = resource.adaptTo(Asset.class);
							if(session.itemExists(pdfJcrNode.getPath() + HdfcHomeLoanConstants.MASTER_META_DATA)) {
								if(pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.METADATA).hasProperty("fieldDisplayTitle")) {
									investorRelationsCategoryModel.setPdfTitle(pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.METADATA).getProperty("fieldDisplayTitle").getString());
								}else {
									investorRelationsCategoryModel.setPdfTitle("");
								}
							}
							if (!Objects.isNull(asset)) {
								if (asset.getMetadataValue(DamConstants.DC_FORMAT) != null && asset.getMetadataValue(DamConstants.DC_FORMAT).equalsIgnoreCase("application/pdf")) {
									investorRelationsCategoryModel.setPdfType("pdf-file");
								} else if (asset.getMetadataValue(DamConstants.DC_FORMAT) != null && asset.getMetadataValue(DamConstants.DC_FORMAT).equalsIgnoreCase("video/mp4")) {
									investorRelationsCategoryModel.setPdfType("video-file");
								} else if (asset.getMetadataValue(DamConstants.DC_FORMAT) != null && asset.getMetadataValue(DamConstants.DC_FORMAT).equalsIgnoreCase("audio/mpeg")) {
									investorRelationsCategoryModel.setPdfType("audio-file");
								} else {
									investorRelationsCategoryModel.setPdfType("other-links");
								}

								if(!pdfJcrNode.getName().isEmpty())
								{
									investorRelationsCategoryModel.setName(pdfJcrNode.getName());
								}else {
									investorRelationsCategoryModel.setName("");
								}

								investorRelationsCategoryModel.setPdfPath(asset.getPath());
								if(!pdfNode.getParent().getPath().isEmpty()) {
									investorRelationsCategoryModel.setFolderName(pdfNode.getParent().getPath());
								}else {
									investorRelationsCategoryModel.setFolderName("");
								}
								String date = HdfcHomeLoanConstants.DATEVALUE;

								if (pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.METADATA).hasProperty(HdfcHomeLoanConstants.UPLOAD_DATE)) {
									date = pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.METADATA).getProperty(HdfcHomeLoanConstants.UPLOAD_DATE).getString();
								}


								if (session.itemExists(pdfJcrNode.getPath() + HdfcHomeLoanConstants.MASTER_PATH)) {
									if (pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).hasProperty(HdfcHomeLoanConstants.CALL_TO_ACTION_LINK)) {
										investorRelationsCategoryModel.setCtaLink(pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).getProperty(HdfcHomeLoanConstants.CALL_TO_ACTION_LINK).getString());
									}else {
										investorRelationsCategoryModel.setCtaLink("");
									}
								}else {
									investorRelationsCategoryModel.setCtaLink("");
								}

								if (session.itemExists(pdfJcrNode.getPath() + HdfcHomeLoanConstants.MASTER_PATH)) {
									if (pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).hasProperty(HdfcHomeLoanConstants.CALL_TO_ACTION_TEXT)) {
										investorRelationsCategoryModel.setCtaText(pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).getProperty(HdfcHomeLoanConstants.CALL_TO_ACTION_TEXT).getString());
									}else {
										investorRelationsCategoryModel.setCtaText("");
									}
								}else {
									investorRelationsCategoryModel.setCtaText("");
								}


								if (session.itemExists(pdfJcrNode.getPath() + HdfcHomeLoanConstants.MASTER_PATH)) {
									if (pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).hasProperty("imagePath")) {
										investorRelationsCategoryModel.setPdfPathAlt(pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).getProperty("imagePath").getString());
									}else {
										investorRelationsCategoryModel.setPdfPathAlt("");
									}
								}else {
									investorRelationsCategoryModel.setPdfPathAlt("");
								}

								if (session.itemExists(pdfJcrNode.getPath() + HdfcHomeLoanConstants.MASTER_PATH)) {
									if (pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).hasProperty(HdfcHomeLoanConstants.UPLOAD_DATE)) {
										date = pdfJcrNode.getNode(JcrConstants.JCR_CONTENT).getNode(HdfcHomeLoanConstants.DATA).getNode(HdfcHomeLoanConstants.MASTER).getProperty(HdfcHomeLoanConstants.UPLOAD_DATE).getString().split("T")[0].trim();
									}
								}


								if (pdfJcrNode.getParent().getNode(JcrConstants.JCR_CONTENT).hasProperty(JcrConstants.JCR_TITLE)) {
									investorRelationsCategoryModel.setFolderTitle(pdfJcrNode.getParent().getNode(JcrConstants.JCR_CONTENT).getProperty(JcrConstants.JCR_TITLE).getString());
								}else {
									investorRelationsCategoryModel.setFolderTitle("");
								}

								investorRelationsCategoryModel.setDate(sdformat.parse(date));
								investorRelationsCategoryModel.setUploadDate(date);
								investorRelationsCategoryModels.add(investorRelationsCategoryModel);

							}

						}
					} catch (RuntimeException | RepositoryException e) {
						hdfcHomeLoanLoggerService.loggerException(e);
					}

				}
				logger.debug("InvestorRelationDetailsServiceImpl getPdfData method ends:");
				return investorRelationsCategoryModels;
			}
			return investorRelationsCategoryModels;
		} catch (RuntimeException | RepositoryException |ParseException|LoginException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
			logger.error("count in InvestorRelationDetailsServiceImpl - gerPdfData Method pdf error - {}", e.toString());
		} finally {
			if (resourceResolver.isLive() && resourceResolver != null) {
				resourceResolver.close();
			}
			if (session.isLive() && session != null) {
				session.logout();
			}
		}

		logger.debug("InvestorRelationDetailsServiceImpl getPdfData method ends:");
		return null;
	}

}
