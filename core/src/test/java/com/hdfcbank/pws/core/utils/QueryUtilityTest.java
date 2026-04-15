package com.hdfcbank.pws.core.utils;

import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.*;
import java.util.List;
import static com.hdfcbank.pws.core.utils.QueryUtility.checkStringValueIsNull;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class QueryUtilityTest {
    // Mocking dependencies
    @InjectMocks
    QueryUtility queryUtility;

    @Mock
    QueryResult queryResult;

    @Mock
    RowIterator rowIterator;

    @Mock
    Row row1;

    @Mock
    Row row2;
    @Mock
    Session session ;
    @Mock
    Workspace workspace ;
    @Mock
    QueryManager queryManager;
    @Mock
    Query query;
    @BeforeEach
     void setUp() {
        MockitoAnnotations.openMocks(QueryUtility.class);
    }

    @Test
    void testGenerateAssetQuery() {
        String storiesCFPath = "/content/dam/stories";
        String expectedQuery = "SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[/content/dam/stories]) ORDER BY asset.[cq:lastModified] DESC";

        String generatedQuery = queryUtility.generateAssetQuery(storiesCFPath);

        assertEquals(expectedQuery, generatedQuery);
    }
    @Test
    void testFetchAssetList() throws RepositoryException {
        // Mocking behavior
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn("/content/dam/image2");

        // Test the method
        List<String> resultList = queryUtility.fetchAssetList(queryResult);

        // Assertions
        assertEquals(2, resultList.size());
        assertEquals("/content/dam/image1", resultList.get(0));
        assertEquals("/content/dam/image2", resultList.get(1));
    }

    @Test
    void testFetchAssetListWithException() throws RepositoryException {

        // Mocking behavior to throw RepositoryException
        when(queryResult.getRows()).thenThrow(new RepositoryException("Mocked exception"));

        // Test the method
        List<String> resultList = queryUtility.fetchAssetList(queryResult);

        // Assertions
        assertEquals(0, resultList.size()); // The method should return an empty list
    }
    @Test
    void testExecuteQuery() throws RepositoryException {

        // Mocking behavior
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);

        // Test the method
        QueryResult result = queryUtility.executeQuery("SELECT * FROM [nt:unstructured]", session);

        // Assertions
        assertEquals(queryResult, result);
    }

    @Test
    void testExecuteQueryWithException() throws RepositoryException {
        // Mocking dependencies

        // Mocking behavior to throw RepositoryException
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenThrow(new RepositoryException("Mocked exception"));

        // Test the method
        QueryResult result = queryUtility.executeQuery("SELECT * FROM [nt:unstructured]", session);

        // Assertions
        assertNull( result); // The method should return null in case of exception

    }
    @Test
     void testGenerateHeaderAssetQuery() {
        // Given
        String storiesCFPath = "/content/stories";

        // When
        String query = queryUtility.generateHeaderAssetQuery(storiesCFPath);

        // Then
        String expectedQuery = "SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[/content/stories]) AND (asset.[jcr:content/cq:parentPath] = '/content/stories') ORDER BY asset.[cq:lastModified] DESC";
        assertEquals(expectedQuery, query);
    }
    @Test
     void testNonNullValue() {
        String input = "Hello";
        String result = checkStringValueIsNull(input);
        assertEquals(input, result);
    }

    @Test
     void testNullValue() {
        String input = null;
        String result = checkStringValueIsNull(input);
        assertEquals("", result);
    }


}
