package com.hdfcbank.pws.core.utils;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToSmallCase;
import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;

import java.util.LinkedList;
import java.util.List;
import java.util.Objects;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import javax.jcr.query.Row;
import javax.jcr.query.RowIterator;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.constants.Literals;
@SuppressWarnings("java:S1118")
public class QueryUtility {

	private static final Logger LOGGER = LoggerFactory.getLogger(QueryUtility.class);

	public static String generateAssetQuery(String storiesCFPath) {
		return "SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[" + storiesCFPath + "])"
				+ " ORDER BY asset.[cq:lastModified] DESC";
	}

	public static String generateStoreDataQuery(String storiesCFPath, String date) {
		return "SELECT * FROM [nt:unstructured] AS s WHERE ISDESCENDANTNODE(s, '" + storiesCFPath
				+ "') AND s.[date] <= '" + date + "'";
	}

	public static String generateQuarterSort(String storiesCFPath) {
		return "SELECT * FROM [dam:Asset] AS asset " + "WHERE ISDESCENDANTNODE(asset,[" + storiesCFPath + "])"
				+ "  ORDER BY asset.[/jcr:content/metadata/date] ASC";
	}

	public static String generateHeaderAssetQuery(String storiesCFPath) {
		return "SELECT * FROM [dam:Asset] AS asset " + "WHERE ISDESCENDANTNODE(asset,[" + storiesCFPath + "])"
				+ " AND (asset.[jcr:content/cq:parentPath] = '" + storiesCFPath + "')"
				+ " ORDER BY asset.[cq:lastModified] DESC";
	}

	public static String generateOfferMenu(String storiesCFPath) {
		return Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath
				+ "]) AND (asset.[jcr:content/data/master/showInNotification] = 'true')ORDER BY asset.[cq:lastModified] DESC";
	}

	public static String getCardsResponse(String storiesCFPath) {
		return Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath
				+ "]) AND (asset.[jcr:content/data/cq:model] = '/conf/hdfcbankpws/settings/dam/cfm/models/cards') ORDER BY asset.[cq:lastModified] DESC";
	}

	public static String generateDynamicFAQResponse(String storiesCFPath) {
		return Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath
				+ "]) AND (asset.[jcr:content/data/cq:model] = '/conf/hdfcbankpws/settings/dam/cfm/models/faq-accordian') ORDER BY asset.[cq:lastModified] DESC";
	}

	public static String categoryFAQResponse(String rootPath) {
		return "SELECT * FROM [sling:Folder] AS s WHERE ISDESCENDANTNODE([" + rootPath + "]) ORDER BY s.[jcr:path] ASC";
	}

	public static String siteNavigationResponse(String rootPath) {
		return "SELECT * FROM [cq:Page] AS s WHERE ISCHILDNODE(s, [" + rootPath + "])";
	}

	public static String getBlogsResponse(String storiesCFPath, List<String> category, List<String> subCategory,
			List<String> type, List<String> tags) {
		StringBuilder queryBuilder = new StringBuilder();
		queryBuilder.append(Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath
				+ "]) AND (asset.[jcr:content/data/cq:model] = '/conf/hdfcbankpws/settings/dam/cfm/models/blogs') ");
		if (Objects.nonNull(category) && !category.isEmpty()) {
			createQuery(queryBuilder, category, "jcr:content/data/master/category", true);
		}
		if (Objects.nonNull(subCategory) && !subCategory.isEmpty()) {
			createQuery(queryBuilder, subCategory, "jcr:content/data/master/subCategory", true);
		}
		if (Objects.nonNull(type) && !tags.isEmpty()) {
			createQuery(queryBuilder, type, "jcr:content/data/master/type", false);
		}
		if (Objects.nonNull(tags) && !tags.isEmpty()) {
			createQuery(queryBuilder, tags, "jcr:content/data/master/cq:tags", true);
		}
		queryBuilder.append(" ORDER BY asset.[jcr:content/data/master/dateAndTime] DESC ");
		return queryBuilder.toString();
	}

	public static QueryResult executeQuery(String query, Session session) {
		QueryResult resultSet = null;
		QueryManager queryManager;
		try {
			Workspace workspace = session.getWorkspace();
			queryManager = workspace.getQueryManager();
			Query queries = queryManager.createQuery(query, Query.JCR_SQL2);
			resultSet = queries.execute();
		} catch (RepositoryException e) {
			LOGGER.error(" RepositoryException: {} ", e.getMessage());

		}
		return resultSet;
	}

	public static List<String> fetchAssetList(QueryResult resultSet) {

		List<String> resultList = new LinkedList<>();
		try {
			RowIterator rowIterator = resultSet.getRows();
			while (rowIterator.hasNext()) {
				Row row = rowIterator.nextRow();
				resultList.add(row.getPath());
			}
		} catch (RepositoryException ex) {
			LOGGER.error("RepositoryException {}", ex.getMessage());
		}
		return resultList;
	}

	public static String checkStringValueIsNull(String value) {
		if (Objects.nonNull(value)) {
			return value;
		}
		return "";
	}
	@SuppressWarnings({"java:S5411","java:S2589","java:S3024"})
	public static StringBuilder createQuery(StringBuilder queryBuilder, List<String> value, String valuePath,
			Boolean query) {
		int i = 0;

		for (String s : value) {
			String lastValue ="";
			if(!query) {
				String[] valueData = s.split(HdfcPwsConstants.FORWARD_SLASH);
				 lastValue = valueData[valueData.length - 1];
			}else {
				lastValue=s;
			}
			if (Boolean.TRUE.equals(query) && i == 0) {
				queryBuilder.append(Literals.Query.AND_ASSET + valuePath + Literals.Query.LIKE
						+ convertToSmallCase(lastValue) + "%') ");
			} else if (Boolean.TRUE.equals(query)) {
				queryBuilder.append(Literals.Query.OR_ASSET + valuePath + Literals.Query.LIKE
						+ convertToSmallCase(lastValue) + "%') ");
			} else if (Boolean.FALSE.equals(query) && i == 0) {
				queryBuilder.append(Literals.Query.AND_ASSET + valuePath + Literals.Query.LIKE
						+ convertToTitleCase(lastValue) + "%') ");
			} else {
				queryBuilder.append(Literals.Query.OR_ASSET + valuePath + Literals.Query.LIKE
						+ convertToTitleCase(lastValue) + "%') ");
			}
			i++;
		}
		queryBuilder.append(")");
		return queryBuilder;
	}
	public static String branchLocatorAssetQuery(String storiesCFPath) {
		return "SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[" + storiesCFPath + "])";
	}
}
