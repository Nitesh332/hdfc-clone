package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.List;

/**
 * @author Naresh.Gounder
 *
 */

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
import com.housingdevelopmentfinancecorp.core.models.HeaderMenuModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.HeaderMenuDetailsService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = HeaderMenuDetailsService.class, immediate = true)
public class HeaderMenuDetailsServiceImpl implements HeaderMenuDetailsService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Override
	public List<HeaderMenuModel> getHeaderLoanProductDetails(String searchPath, ResourceHelper resourceHelper) {

		logger.debug("HeaderMenuDetailsServiceImpl getHeaderLoanProductDetails method starts :");
		List<HeaderMenuModel> headerLoanProductList = new ArrayList<>();

		if (!searchPath.equals("")) {
			Session session = null;
			ResourceResolver resourceResolver = null;

			try {
				resourceResolver = resourceHelper.getResourceResolver();
				session = resourceResolver.adaptTo(Session.class);
				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuilder queryStringBuilder = new StringBuilder();

				queryStringBuilder.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([" + searchPath
						+ "]) order by s.[jcr:created]");
				logger.debug("SQL QUERY - getHeaderLoanProductDetails - {}", queryStringBuilder);

				Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();

				while (nodeIterator.hasNext()) {

					Node node = nodeIterator.nextNode();
					Node cfnode = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master")
							.adaptTo(Node.class);
					HeaderMenuModel headerLoanProductModel = new HeaderMenuModel();
					headerLoanProductModel.setListTitle(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.LIST_TITLE));
					headerLoanProductModel.setLinkForTheImage(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.LINK_FOR_THE_IMAGE));
					headerLoanProductModel.setTarget(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.TARGET));
					headerLoanProductModel.setIconPath(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.ICON_PATH));
					headerLoanProductModel.setListTitleLink(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.LIST_TITLE_LINK));
					headerLoanProductModel.setIconAltText(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.ICON_ALT_TEXT));
					headerLoanProductModel.setListColumns(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.LIST_COLUMNS));
					headerLoanProductModel.setCfType(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.CFTYPE));
					headerLoanProductModel.setFragOrder(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.FRAGORDER));
					headerLoanProductModel.setTargetTab(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.TATGET_TAB));
					headerLoanProductModel.setListItems(CheckPropertyUtils.getMultiValue(cfnode,HdfcHomeLoanConstants.LIST_ITEMS));
					headerLoanProductModel.setSecondaryMenuItem(CheckPropertyUtils.getMultiValue(cfnode,HdfcHomeLoanConstants.SECONDARY_MENU_ITEM));
					headerLoanProductModel.setCfType(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.CFTYPE));
					headerLoanProductModel.setFragOrder(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.FRAGORDER));
					headerLoanProductModel.setTargetTab(CheckPropertyUtils.getDataValue(cfnode,HdfcHomeLoanConstants.TATGET_TAB));
					headerLoanProductList.add(headerLoanProductModel);
				}

			} catch (RuntimeException | LoginException | RepositoryException e) {
				hdfcHomeLoanLoggerService.loggerException(e);

			} finally {
				if (resourceResolver != null && resourceResolver.isLive())
					resourceResolver.close();
				if (session != null && session.isLive())
					session.logout();
			}
		}

		logger.debug("headerLoanProductList size - {}", headerLoanProductList.size());
		logger.debug("HeaderMenuDetailsServiceImpl getHeaderLoanProductDetails method ends :");
		return headerLoanProductList;

	}

}
