package com.housingdevelopmentfinancecorp.core.services.impl;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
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
import com.housingdevelopmentfinancecorp.core.models.BlogDetailsModel;
import com.housingdevelopmentfinancecorp.core.services.BlogDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = BlogDetailsService.class, immediate = true)
public class BlogDetailsServiceImpl implements BlogDetailsService {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;
	private SimpleDateFormat sdformat = new SimpleDateFormat("yyyy-MM-dd");

	@Override
	public List<BlogDetailsModel> getData(String searchPath, String orderBy, String featured, String count,
			String related) {

		logger.debug("Blog Details Service Impl - get data method starts:");
		Session session = null;
		ResourceResolver resourceResolver = null;
		List<BlogDetailsModel> blogsDataArrayList = new ArrayList<>();
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			QueryManager queryManager = session.getWorkspace().getQueryManager();
			if (searchPath.contains("/blog/")) {
				blogsDataArrayList = getDataByCategoryNames(searchPath, queryManager, orderBy, featured, count,
						related);
			} else {
				blogsDataArrayList = getAllData(searchPath, queryManager, orderBy, featured, count, related);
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
		logger.debug("Blog Details Service Impl - get data method ends:");
		return blogsDataArrayList;
	}

	private List<BlogDetailsModel> getAllData(String searchPath, QueryManager queryManager, String orderBy,
			String featured, String count, String related) {

		logger.debug("Blog Details Service Impl - getAlldata method starts:");
		List<BlogDetailsModel> blogDetailModelArrayList = new ArrayList<>();
		try {
			StringBuilder queryBuilder = new StringBuilder();

			queryBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath
					+ "]) and s.[pageImage] IS NOT NULL");

			if (featured.equals("Y")) {
				queryBuilder.append(" and s.[featuredBlog] = 'true' ");
			}
			if (related.equals("Y")) {
				queryBuilder.append(" and s.[relatedBlog] = 'true' ");
			}
			queryBuilder.append(" ORDER BY s.[articalPublishDate] " + orderBy);
			logger.debug("getAllData - query - {}", queryBuilder);
			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
			if (!count.equals("")) {
				query.setLimit(Integer.valueOf(count));
			}
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();
			while (nodeIterator.hasNext()) {
				Node node = nodeIterator.nextNode();
				String[] categoryNameArr = node.getPath().split("/");
				String categoryName = categoryNameArr[categoryNameArr.length - 3].trim();
				BlogDetailsModel blogDetailsModel = new BlogDetailsModel();
				blogDetailsModel.setPageTitle(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_BLOG_TITLE));
				blogDetailsModel.setPageImage(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_IMAGE));
				blogDetailsModel.setDescription(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_BLOG_DESCRIPTION));
				blogDetailsModel.setPageBlogDate(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_BLOG_DATE));
				blogDetailsModel.setUrl(node.getPath().split("/jcr:content")[0].trim());
				blogDetailsModel.setCategoryName(categoryName);

				if (categoryName.equals("home-hdfc")) {
					blogDetailsModel.setCategoryText("At Home with HDFC");
				} else {
					blogDetailsModel.setCategoryText(categoryName.replace("-", " "));
				}

				blogDetailModelArrayList.add(blogDetailsModel);

			}
		} catch (RuntimeException | RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("Blog Details Service Impl - getAlldata method ends:");
		return blogDetailModelArrayList;
	}

	private List<BlogDetailsModel> getDataByCategoryNames(String searchPath, QueryManager queryManager, String orderBy,
			String featured, String count, String related) {

		logger.debug("Blog Details Service Impl -  blog getDataByCategoryNames method starts");
		List<BlogDetailsModel> blogDetailModelArrayList = new ArrayList<>();

		try {

			String[] categoryNameArr = searchPath.split("/");
			String categoryName = categoryNameArr[categoryNameArr.length - 1].trim();
			StringBuilder queryBuilder = new StringBuilder();
			queryBuilder.append("SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE([" + searchPath
					+ "]) and s.[pageImage] IS NOT NULL");

			if (featured.equals("Y")) {
				queryBuilder.append(" and s.[featuredBlog] = 'true' ");
			}

			if (related.equals("Y")) {
				queryBuilder.append(" and s.[relatedBlog] = 'true' ");
			}

			queryBuilder.append(" ORDER BY s.[articalPublishDate] " + orderBy);

			logger.debug("getDataByCategoryNames method - query - {}", queryBuilder);
			Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);

			if (!count.equals("")) {
				query.setLimit(Integer.valueOf(count));
			}
			QueryResult queryResult = query.execute();
			NodeIterator nodeIterator = queryResult.getNodes();

			while (nodeIterator.hasNext()) {
					Node node = nodeIterator.nextNode();
					BlogDetailsModel blogDetailsModel = new BlogDetailsModel();
				blogDetailsModel.setPageTitle(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_BLOG_TITLE));
				blogDetailsModel.setPageImage(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_IMAGE));
				blogDetailsModel.setDescription(CheckPropertyUtils.getDataValue(node,HdfcHomeLoanConstants.PAGE_BLOG_DESCRIPTION));
				blogDetailsModel.setUrl(node.getPath().split("/jcr:content")[0].trim());

					if (node.hasProperty(HdfcHomeLoanConstants.PAGE_BLOG_DATE)) {
						String time = node.getProperty(HdfcHomeLoanConstants.PAGE_BLOG_DATE).getString().split("T")[0]
								.trim();
						Date date = sdformat.parse(time);
						SimpleDateFormat formatter = new SimpleDateFormat("MMM dd,yyyy");
						time = formatter.format(date);
						blogDetailsModel.setPageBlogDate(time);
					} else {
						blogDetailsModel.setPageBlogDate("");
					}

					blogDetailsModel.setCategoryName(categoryName);

					if (categoryName.equals("home-hdfc")) {
						blogDetailsModel.setCategoryText("At Home with HDFC");
					} else {
						blogDetailsModel.setCategoryText(categoryName.replace("-", " "));
					}
					blogDetailModelArrayList.add(blogDetailsModel);

			}

		} catch (ParseException |RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("Blog Details Service Impl - blog getDataByCategoryNames method ends");
		return blogDetailModelArrayList;
	}

}
