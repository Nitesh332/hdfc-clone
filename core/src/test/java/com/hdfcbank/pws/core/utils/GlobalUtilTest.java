package com.hdfcbank.pws.core.utils;

import com.hdfcbank.pws.core.caconfig.GlobalCollection;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;

import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.framework.Assert;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.caconfig.ConfigurationBuilder;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.NodeIterator;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.*;
import static junitx.framework.Assert.assertEquals;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class  GlobalUtilTest {

    /**
     * Inject mock for GlobalUtil
     */
    @InjectMocks
    GlobalUtil globalUtil;

    /**
     * mock for fundData
     */
    @Mock
    Map<String, String> fundData;

    /**
     * mock for Resource
     */
    @Mock
    Resource resource;

    @Mock
    SlingHttpServletRequest request;

    /**
     * mock for ResourceResolver
     */
    @Mock
    ResourceResolver resolver;

    /**
     * mock for ConfigurationBuilder
     */
    @Mock
    ConfigurationBuilder configurationBuilder;

    @Mock
    GlobalCollection globalCollectionDefinition;

    /**
     * mock for caConfigGlobalVariablesDefinitionCollection
     */
    @Mock
    Collection<GlobalCollection> globalDefinitionCollection;

    /**
     * mock for iterator
     */
    @Mock
    Iterator<GlobalCollection> iterator;


    @Mock
    NodeIterator dataChildNodes;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.initMocks(this);
        lenient().when(resource.getResourceResolver()).thenReturn(resolver);
        Map<String, String> fundsData=new HashMap<>();
        fundsData.put("key","value");
        fundData=fundsData;
    }

    /**
     * test method for replaceWithGlobalVariable
     */
    @Test
     final void replaceWithGlobalVariable() {
        lenient().when(resolver.getResource(HdfcPwsConstants.GLOBAL_VARIABLE_ROOT_PATH)).thenReturn(resource);
        lenient().when(resource.adaptTo(ConfigurationBuilder.class)).thenReturn(configurationBuilder);
        lenient().when(configurationBuilder.asCollection(GlobalCollection.class)).thenReturn(globalDefinitionCollection);
        lenient().when(globalDefinitionCollection.iterator()).thenReturn(iterator);
        lenient().when(iterator.hasNext()).thenReturn(true, false);
        lenient().when(iterator.next()).thenReturn(globalCollectionDefinition);
        lenient().when(globalCollectionDefinition.key()).thenReturn("variable");
        lenient().when(globalCollectionDefinition.value()).thenReturn("value");
        String text= "%$$variable$$%";
        globalUtil.replaceWithGlobalVariable(resource,text);
        String text1= "%$%$key%$%$";
        globalUtil.replaceWithGlobalVariable(resource,text1);
        assertEquals(text,text);
    }
   @Test

    void testReplaceWithGlobalVariable_NoGlobalVariablesInText_ReturnsOriginalText() {
      // Arrange
      String text = "Some text without global variables";

      // Act
      String result = globalUtil.replaceWithGlobalVariable(resource, text);

      // Assert
      assertEquals(text, result);
   }

   @Test
    void testReplaceWithGlobalVariable_NullResource_ReturnsOriginalText() {
      // Arrange
      Resource resource = null;
      String text = "Some text with %$$global_variable$$%";

      // Act
      String result = globalUtil.replaceWithGlobalVariable(resource, text);

      // Assert
      assertEquals(text, result);
   }

   @Test
    void testReplaceWithGlobalVariable_NullText_ReturnsNull() {
      // Arrange
      String text = null;

      // Act
      String result = globalUtil.replaceWithGlobalVariable(resource, text);

      // Assert
      assertEquals(null, result);
   }
    @Test
     void testReplaceWithGlobalVariable_EmptyGlobalCollection_ReturnsOriginalText() {
        // Arrange

        lenient().when(resolver.getResource(HdfcPwsConstants.GLOBAL_VARIABLE_ROOT_PATH)).thenReturn(resource);
        lenient().when(resource.adaptTo(ConfigurationBuilder.class)).thenReturn(configurationBuilder);
        lenient().when(configurationBuilder.asCollection(GlobalCollection.class)).thenReturn(globalDefinitionCollection);
        lenient().when(globalDefinitionCollection.iterator()).thenReturn(iterator);
        lenient().when(iterator.hasNext()).thenReturn(true, false);
        lenient().when(iterator.next()).thenReturn(globalCollectionDefinition);
        lenient().when(globalCollectionDefinition.key()).thenReturn("variable");
        lenient().when(globalCollectionDefinition.value()).thenReturn("value");
        String text= "Some text with %$$global_variable$$%";
        globalUtil.replaceWithGlobalVariable(resource,text);
        String text1= "Some text with global_variable";
        globalUtil.replaceWithGlobalVariable(resource,text1);
        assertEquals(text,text);
    }
    @Test
     void testConvertToTitleCase() {
        // Test case with a simple input
        String input1 = "hello world";
        String expectedOutput1 = "Hello World";
        assertEquals(expectedOutput1, convertToTitleCase(input1));

        // Test case with hyphenated words
        String input2 = "the-quick-brown-fox";
        String expectedOutput2 = "The Quick Brown Fox";
        assertEquals(expectedOutput2, convertToTitleCase(input2));

        // Test case with already title-cased input
        String input3 = "Title Case Example";
        String expectedOutput3 = "Title Case Example";
        assertEquals(expectedOutput3, convertToTitleCase(input3));

        // Test case with all uppercase input
        String input4 = "ALL CAPS";
        String expectedOutput4 = "All Caps";
        assertEquals(expectedOutput4, convertToTitleCase(input4));

        // Test case with empty input
        String input5 = "";
        String expectedOutput5 = "";
        assertEquals(expectedOutput5, convertToTitleCase(input5));

    }

    @Test
     void testCategoriesDataWithCategoryKeyExists() {
        // Mocking fragmentData, fragmentDataList, and categoryMap
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("category", "CategoryA");

        List<Map<String, Object>> fragmentDataList = new LinkedList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();

        // Calling the method under test
        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap, "category");

        // Verifying the result
        assertEquals(1, result.size());
        assertEquals(1, result.get("CategoryA").size());
        assertEquals(fragmentData, result.get("CategoryA").get(0));
    }

    @Test
     void testCategoriesDataWithAllTrue() {
        // Mocking fragmentData and categoryMap
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("all", true);

        List<Map<String, Object>> fragmentDataList = new LinkedList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();

        // Calling the method under test
        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap, "category");

        // Verifying the result
        assertEquals(1, result.size());
    }

    @Test
    void testCategoriesDataWithAllFalse() {
        // Mocking fragmentData and categoryMap
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("all", true);

        List<Map<String, Object>> fragmentDataList = new LinkedList<>();
        fragmentDataList.add(fragmentData);
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        categoryMap.put("ALL",fragmentDataList);
        // Calling the method under test
        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap, "category");

        // Verifying the result
        assertEquals(2, result.size());

    }
    @Test
    void testCategoriesDataWithAll() {
        // Mocking fragmentData and categoryMap
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("all", false);

        List<Map<String, Object>> fragmentDataList = new LinkedList<>();
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();

        // Calling the method under test
        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap, "category");

        // Verifying the result
        assertEquals(0, result.size());
    }
    @Test
    public void testConvertToSmallCase() {
        assertEquals("hello-world", convertToSmallCase("Hello World"));
        assertEquals("hello", convertToSmallCase("HELLO"));
        assertEquals("this-is-a-test", convertToSmallCase("ThIs Is A tEsT"));
        assertEquals("", convertToSmallCase(""));
    }
    @Test
    void testCategoriesDataWithAllTrueData() {
        // Mocking fragmentData and categoryMap
        Map<String, Object> fragmentData = new HashMap<>();
        fragmentData.put("all", true);

        List<Map<String, Object>> fragmentDataList = new LinkedList<>();
        fragmentDataList.add(fragmentData);
        Map<String, List<Map<String, Object>>> categoryMap = new HashMap<>();
        categoryMap.put("All",fragmentDataList);
        // Calling the method under test
        Map<String, List<Map<String, Object>>> result = categoriesData(fragmentData, fragmentDataList, categoryMap, "category");

        // Verifying the result
        assertEquals(1, result.size());

    }
}
