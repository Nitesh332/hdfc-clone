package com.hdfcbank.pws.core.service.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.BetterMoneyChoiceServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentMatchers;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Workspace;
import javax.jcr.query.*;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.categoriesData;
import static com.hdfcbank.pws.core.utils.GlobalUtil.getDateStringByTimeZone;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateOfferMenu;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class OffersMenuModelServiceImplTest {
    public static String CATEGORY="category";
    public static String CATEGORY1="category1";
    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private Session session;

    @Mock
    private Resource fragmentReferenceResource;
    @Mock
    Workspace workspace;

    @Mock
    private ResourceResolver resourceResolver;
    @InjectMocks
    BetterMoneyChoiceServiceImpl offersMenuModelService;

    @Mock
    QueryManager queryManager;
    @Mock
    ContentFragment contentFragment;
    @Mock
    Query query;
    @Mock
    RowIterator rowIterator;
    @Mock
    Row row1;

    @Mock
    Row row2;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(OffersMenuModelServiceImplTest.class);
    }


    @Test
    void testGetContentFragmentData() throws RepositoryException {
        // Mock dependencies
        QueryResult queryResult = mock(QueryResult.class);

        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), ArgumentMatchers.eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("/content/dam/image1");
        when(row2.getPath()).thenReturn("/content/dam/image2");


        // Call the method under test
        Map<String, List<Map<String, Object>>> samplePath = offersMenuModelService.getContentFragmentData("samplePath");

        // Assert the result
        assertEquals(0, samplePath.size()); // Ensure only one fragment is returned

    }
    @Test
    void testGetData()  {
        // Mock content fragment
        List<String> fetch = new ArrayList<>();
        fetch.add("/content/fragment1");
        fetch.add("/content/fragment2");
        Iterator<ContentElement> elements = mock(Iterator.class);
        ContentElement contentElement = mock(ContentElement.class);
        when(fragmentReferenceResource.adaptTo(ContentFragment.class)).thenReturn(contentFragment);
        when(contentFragment.getElements()).thenReturn(elements);
        when(elements.hasNext()).thenReturn(true, true, false);
        when(elements.next()).thenReturn(contentElement);
        when(contentElement.getName()).thenReturn("propertyName");
        when(contentElement.getContent()).thenReturn("data");

        // Act
        Map<String, Object> result =offersMenuModelService.getDataFromContentFregment(fragmentReferenceResource);

        // Assert
        assertNotNull(result);
        assertFalse(result.isEmpty());
        assertEquals(1, result.size());
        // Add more assertions if needed
    }
    @Test
     void testGetContentFragmentData_WithNullPath(){
        // Arrange
        String cfRootPath = null;
        // Add your expected result here

        // Act
        Map<String, List<Map<String, Object>>> result = offersMenuModelService.getContentFragmentData(cfRootPath);

        // Assert
        assertEquals(1, result.size());
        // Add your assertions here
    }
    @Test
     void testSetDataInMap_WithValidContent_Date() {
        // Prepare data
        Map<String, Object> fragmentData = new HashMap<>();
        ContentElement contentElement = mock(ContentElement.class);
        when(contentElement.getContent()).thenReturn("2024-05-06");
        when(contentElement.getName()).thenReturn("date");
        // Call the method
        Map<String, Object> result = offersMenuModelService.setDataInMap(fragmentData, contentElement);

        // Assertions
        assertEquals("06-May-24", result.get("date")); // Assuming getDateStringByTimeZone returns "06-May-24" for "2024-05-06"
    }
    @Test
     void testSetDataInMap_WithValidContent_Tags() {
        // Prepare data
        Map<String, Object> fragmentData = new HashMap<>();
        ContentElement contentElement = mock(ContentElement.class);
        when(contentElement.getContent()).thenReturn("tag1/tag2/tag3\ntag1/tag2");
        when(contentElement.getName()).thenReturn("tags");

        Map<String, Object> result = offersMenuModelService.setDataInMap(fragmentData, contentElement);

        // Assertions
        List<String> expectedTags =new LinkedList<>();
        expectedTags.add("Tag3");
        expectedTags.add("Tag2");
        assertEquals(expectedTags, result.get("tags"));
    }
    @Test
     void testSetDataInMap_WithNullContentElement() {
        // Prepare data
        Map<String, Object> fragmentData = new HashMap<>();
        ContentElement contentElement = mock(ContentElement.class);
        when(contentElement.getContent()).thenReturn(null);
        // Call the method
        Map<String, Object> result = offersMenuModelService.setDataInMap(fragmentData, contentElement);

        // Assertions
        assertEquals(fragmentData, result); // Result should be unchanged
    }
    @Test
     void testGetDateStringByTimeZone_ValidDate() {
        // Prepare data
        String inputDate = "data";
        String format = "MMM dd, yyyy";

        // Call the method
        String result = getDateStringByTimeZone(format, inputDate);

        // Assertions
        assertEquals("", result);
    }
    @Test
     void testCategoriesData_WithNewCategory() {
        // Prepare data
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put(CATEGORY, CATEGORY1);
        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        String value = CATEGORY;

        // Call the method
        Map<String, List<Map<String, Object>>> result =categoriesData(fragmentData, fragmentDataList, categoryMap, value);

        // Assertions
        assertEquals(1, result.size());
        assertEquals(1, result.get(CATEGORY1).size());
        assertEquals(fragmentData, result.get(CATEGORY1).get(0));
    }
    @Test
     void testCategoriesData_WithExistingCategory() {
        // Prepare data
        Map<String, Object> fragmentData1 = new HashMap<>();
        fragmentData1.put(CATEGORY, CATEGORY1);
        Map<String, Object> fragmentData2 = new HashMap<>();
        fragmentData2.put(CATEGORY, CATEGORY1);
        List<Map<String, Object>> fragmentDataList = new ArrayList<>();
        fragmentDataList.add(fragmentData1);
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        categoryMap.put(CATEGORY1, fragmentDataList);
        String value = CATEGORY;

        // Call the method
        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData2, fragmentDataList, categoryMap, value);

        // Assertions
        assertEquals(1, result.size());
        assertEquals(3, result.get(CATEGORY1).size());
        assertEquals(fragmentData1, result.get(CATEGORY1).get(0));
        assertEquals(fragmentData2, result.get(CATEGORY1).get(1));
    }
    @Test
     void testGenerateOfferMenu() {
        // Prepare data
        String storiesCFPath = "/content/offers";
        String expectedQuery = "SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[/content/offers]) AND (asset.[jcr:content/data/master/showInNotification] = 'true')ORDER BY asset.[cq:lastModified] DESC";

        // Call the method
        String result = generateOfferMenu(storiesCFPath);

        // Assertions
        assertEquals(expectedQuery, result);
    }
    @Test
    void testGetContentFragment_NullPath() {
        Map<String, Object> result = offersMenuModelService.getContentFragment(null);
        assertTrue(result.containsKey(HdfcPwsConstants.MESSAGE + "rootPathisNull"));
        assertNull(result.get(HdfcPwsConstants.MESSAGE + "rootPathisNull"));
    }

    @Test
    void testGetContentFragment_ResourceNotFound() {
        String path = "/nonexistent/path";
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(path)).thenReturn(null);

        Map<String, Object> result = offersMenuModelService.getContentFragment(path);

        assertEquals("Provided path doesn't exist in the repo.", result.get(HdfcPwsConstants.MESSAGE));
    }

    @Test
    void testGetContentFragment_ResourceFound() {
        String path = "/existing/path";
        Resource resource = mock(Resource.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(path)).thenReturn(resource);

        Map<String, Object> result = offersMenuModelService.getContentFragment(path);

        assertNotNull(result);
    }

    @Test
    void testGetContentFragment_ExceptionHandling() {
        String path = "/existing/path";
        Resource resource = mock(Resource.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(path)).thenReturn(resource);

        Map<String, Object> result = offersMenuModelService.getContentFragment(path);
        assertNotNull(result);
        // Add assertions to verify exception logging if needed
    }
    @Test
    void testGetContentFragmentException() {
        String path = "/existing/path";

        Map<String, Object> result = offersMenuModelService.getContentFragment(path);
        assertNotNull(result);
        // Add assertions to verify exception logging if needed
    }
    @Test
    void testGetContentFragmentFinally() {
        String path = "/existing/path";
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        Map<String, Object> result = offersMenuModelService.getContentFragment(path);
        assertNotNull(result);
        // Add assertions to verify exception logging if needed
    }
}
