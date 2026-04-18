package com.hdfcbank.pws.core.utils;

import com.hdfcbank.pws.core.constants.Literals;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.*;

import java.util.LinkedList;
import java.util.List;
import java.util.Objects;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToSmallCase;
import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;


public class QueryUtility {
    private static final Logger LOGGER = LoggerFactory.getLogger(QueryUtility.class);

    public static String generateAssetQuery(String storiesCFPath) {
        return "SELECT * FROM [dam:Asset] AS asset " + "WHERE ISDESCENDANTNODE(asset,[" + storiesCFPath + "])"
                + " ORDER BY asset.[cq:lastModified] DESC";
    }

    public static String generateHeaderAssetQuery(String storiesCFPath) {
        return "SELECT * FROM [dam:Asset] AS asset " + "WHERE ISDESCENDANTNODE(asset,[" + storiesCFPath + "])"
                + " AND (asset.[jcr:content/cq:parentPath] = '" + storiesCFPath + "')"
                + " ORDER BY asset.[cq:lastModified] DESC";
    }

    public static String generateOfferMenu(String storiesCFPath) {
        return Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath + "]) AND (asset.[jcr:content/data/master/showInNotification] = 'true')ORDER BY asset.[cq:lastModified] DESC";
    }

    public static String getCardsResponse(String storiesCFPath) {
        return Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath + "]) AND (asset.[jcr:content/data/cq:model] = '/conf/hdfcbankpws/settings/dam/cfm/models/cards') ORDER BY asset.[cq:lastModified] DESC";
    }

    public static String getBlogsResponse(String storiesCFPath, List<String> category,List<String> subCategory, List<String> type,List<String> tags) {
        StringBuilder queryBuilder = new StringBuilder();
        queryBuilder.append(Literals.Query.SELECT_FORM_DAM_ASSET_AS_ASSET + storiesCFPath + "]) AND (asset.[jcr:content/data/cq:model] = '/conf/hdfcbankpws/settings/dam/cfm/models/blogs') ");
        if (Objects.nonNull(category)&&category.size()>0) {
            createQuery(queryBuilder,category,"jcr:content/data/master/category",true);
        }
        if (Objects.nonNull(subCategory)&&subCategory.size()>0) {
            createQuery(queryBuilder,subCategory,"jcr:content/data/master/subCategory",true);
        }
        if (Objects.nonNull(type)&&type.size()>0) {
            createQuery(queryBuilder,type,"jcr:content/data/master/type",false);
        }
        if (Objects.nonNull(tags)&&tags.size()>0) {
            createQuery(queryBuilder,tags,"jcr:content/data/master/cq:tags",true);
        }
        queryBuilder.append(" ORDER BY asset.[dateAndTime] DESC ");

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

   public static StringBuilder createQuery(StringBuilder queryBuilder, List<String> value, String valuePath,Boolean query){
           int i=0;

       for (String s : value) {
           String[] valueData = s.split("/");
           String lastValue = valueData[valueData.length - 1];
           if(Boolean.TRUE.equals(query)&&i==0) {
               queryBuilder.append(Literals.Query.AND_ASSET + valuePath + Literals.Query.LIKE + convertToSmallCase(lastValue) + "%') ");
           }else if(Boolean.TRUE.equals(query)){
               queryBuilder.append(Literals.Query.OR_ASSET + valuePath + Literals.Query.LIKE + convertToSmallCase(lastValue) + "%') ");
           } else if(Boolean.FALSE.equals(query)&&i==0){
               queryBuilder.append(Literals.Query.AND_ASSET + valuePath + Literals.Query.LIKE + convertToTitleCase(lastValue)+ "%') ");
           }else {
               queryBuilder.append(Literals.Query.OR_ASSET + valuePath + Literals.Query.LIKE + convertToTitleCase(lastValue)+ "%') ");
           }
           i++;
       }
       queryBuilder.append(")");
        return queryBuilder;
    }
}
