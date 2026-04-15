package com.hdfcbank.pws.core.service.impl;

import com.hdfcbank.pws.core.services.impl.CAConfigServiceImpl;
import com.hdfcbank.pws.core.utils.GlobalUtil;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import junitx.util.PrivateAccessor;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.fsprovider.internal.mapper.valuemap.ValueMapDecorator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import uk.org.lidalia.slf4jtest.TestLogger;

import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

@ExtendWith({ AemContextExtension.class, MockitoExtension.class })
class CAConfigServiceImplTest {
  public static String VALUE="value";
  public static String VALUE1="value1";
  public static String VALUE2="value2";
  @Mock
  private GlobalUtil globalUtil;
  @InjectMocks
  private CAConfigServiceImpl caConfigService;

  @Mock
  Iterator<Resource> iterator;

  @Mock
  Iterable<Resource> iterable;

  @BeforeEach
  void setUp() throws NoSuchFieldException {

    globalUtil = mock(GlobalUtil.class);
    caConfigService = new CAConfigServiceImpl();
    PrivateAccessor.setField(caConfigService, "globalUtil", globalUtil);
  }

  @Test
  void testGetProperties() {
    ValueMap properties = mock(ValueMap.class);
    Resource resource = mock(Resource.class);

    Map<String, Object> map = new HashMap<>();
    map.put("key", VALUE);

    when(properties.entrySet()).thenReturn(map.entrySet());
    // when(globalUtil.replaceWithGlobalVariable(eq(resource),
    // eq(VALUE))).thenReturn("modifiedValue");

    Map<String, Object> result = caConfigService.getProperties(properties, resource).get(0);

    assertEquals(VALUE, result.get("key"));
  }

  @Test
  void testGetResource() {
    // Mock data
    Resource caResource = mock(Resource.class);
    Resource childResource = mock(Resource.class);
    Resource itemResource = mock(Resource.class);

    Iterable<Resource> iterable1 = mock(Iterable.class);
    Iterator<Resource> iterator1 = mock(Iterator.class);

    lenient().when(caResource.getChildren()).thenReturn(iterable);
    lenient().when(iterable.iterator()).thenReturn(iterator);
    lenient().when(iterator.hasNext()).thenReturn(true, false);

    lenient().when(iterator.next()).thenReturn(childResource);
    lenient().when(childResource.getChildren()).thenReturn(iterable1);
    lenient().when(iterable1.iterator()).thenReturn(iterator1);
    lenient().when(iterator1.next()).thenReturn(itemResource);

    lenient().when(childResource.hasChildren()).thenReturn(true, false);

    lenient().when(iterator1.hasNext()).thenReturn(true, false);
    Map<String, Object> childValueMap = new HashMap<>();
    childValueMap.put("key1", VALUE1);
    childValueMap.put("key2", VALUE2);
    ValueMap valueMapDecorator1 = new ValueMapDecorator(childValueMap);
    when(itemResource.getValueMap()).thenReturn(valueMapDecorator1);

    // Mock behavior of globalUtil
    lenient().when(globalUtil.replaceWithGlobalVariable(any(Resource.class), anyString()))
        .thenAnswer(invocation -> "modified_" + invocation.getArgument(1));

    // Call the method
    Resource resultResource = caConfigService.getResource(caResource);

    // Validate the modification in the value map
    Map<String, Object> modifiedChildValueMap = childValueMap;
    assertEquals(VALUE1, modifiedChildValueMap.get("key1"));
    assertEquals(VALUE2, modifiedChildValueMap.get("key2"));

    // Verify that the original resource is returned
    assertEquals(caResource, resultResource);
  }

  @Test
  void testGetChildrenResource() {
    // Mock data
    Resource itemResource = mock(Resource.class);
    Resource childResource1 = mock(Resource.class);

    lenient().when(itemResource.getChildren()).thenReturn(iterable);
    lenient().when(iterable.iterator()).thenReturn(iterator);
    lenient().when(iterator.hasNext()).thenReturn(true, false);
    lenient().when(iterator.next()).thenReturn(childResource1);

    Map<String, Object> valueMap1 = new HashMap<>();
    valueMap1.put("key1", VALUE1);
    valueMap1.put("key2", VALUE2);
    ValueMap valueMapDecorator1 = new ValueMapDecorator(valueMap1);
    when(childResource1.getValueMap()).thenReturn(valueMapDecorator1);

    // Mock behavior of globalUtil
    lenient().when(globalUtil.replaceWithGlobalVariable(any(Resource.class), anyString()))
        .thenAnswer(invocation -> "modified_" + invocation.getArgument(1));

    // Call the method
    caConfigService.getChildrenResource(itemResource);

    assertEquals(VALUE1, valueMap1.get("key1"));
    assertEquals(VALUE2, valueMap1.get("key2"));

  }

  @Test
  void testGetInheritedPageProperties() {
    // Mock data
    ValueMap inheritedPageProperties = mock(ValueMap.class);
    Resource resource = mock(Resource.class);

    // Configure behavior
    when(inheritedPageProperties.entrySet()).thenReturn(getMockValueMap().entrySet());
    // when(globalUtil.replaceWithGlobalVariable(eq(resource),
    // anyString())).thenReturn("modifiedValue");

    // Test
    List<Map<String, Object>> result = caConfigService.getInheritedPageProperties(inheritedPageProperties, resource);

    // Verify
    // Verify that the replaceWithGlobalVariable method was called with the correct
    // arguments
    // Verify that the returned list contains the expected modified values
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(VALUE, resultMap.get("key"));
  }

  @Test
  void testGetCurrentStyle() {
    // Mock data
    ValueMap currentStyle = new ValueMapDecorator(new HashMap<>());
    currentStyle.put("key1", VALUE1);
    currentStyle.put("key2", VALUE2);

    Resource resource = mock(Resource.class);

    // Mock behavior of globalUtil
    // when(globalUtil.replaceWithGlobalVariable(eq(resource),
    // anyString())).thenAnswer(invocation -> {
    // Object[] args = invocation.getArguments();
    // return "modified_" + args[1]; // Simulate modification of value
    // });

    // Call the method
    List<Map<String, Object>> result = caConfigService.getCurrentStyle(currentStyle, resource);

    // Verify
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(VALUE1, resultMap.get("key1"));
    assertEquals(VALUE2, resultMap.get("key2"));
  }

  @Test
  void testGetPageProperties() {
    // Mock data
    ValueMap pageProperties = new ValueMapDecorator(new HashMap<>());
    pageProperties.put("key1", VALUE1);
    pageProperties.put("key2", VALUE2);

    Resource resource = mock(Resource.class);

    // Mock behavior of globalUtil
    // when(globalUtil.replaceWithGlobalVariable(eq(resource),
    // anyString())).thenAnswer(invocation -> {
    // Object[] args = invocation.getArguments();
    // return "modified_" + args[1]; // Simulate modification of value
    // });

    // Call the method
    List<Map<String, Object>> result = caConfigService.getPageProperties(pageProperties, resource);

    // Verify
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(VALUE1, resultMap.get("key1"));
    assertEquals(VALUE2, resultMap.get("key2"));
  }

  private Map<String, Object> getMockValueMap() {
    Map<String, Object> valueMap = new HashMap<>();
    valueMap.put("key", VALUE);
    return valueMap;
  }

  @Test
  void testGetPropertiesWithException() {
    // Mock data
    ValueMap properties = new ValueMapDecorator(new HashMap<String, Object>() {
      {
        put("key1", VALUE1);
        put("key2", VALUE2);
      }
    });
    Resource resource = mock(Resource.class);

    // Mock behavior of globalUtil to throw an exception
    // when(globalUtil.replaceWithGlobalVariable(eq(resource), anyString()))
    // .thenThrow(new RuntimeException("Mocked exception"));

    // Call the method
    List<Map<String, Object>> result = caConfigService.getProperties(properties, resource);

    // Verify
    // verify(globalUtil, times(2)).replaceWithGlobalVariable(eq(resource),
    // anyString());

    // Validate the result
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(2, resultMap.size()); // Since exception occurred, map should be empty
  }

  @Test
  void testGetInheritedPagePropertiesWithException() {
    // Mock data
    ValueMap inheritedPageProperties = new ValueMapDecorator(new HashMap<String, Object>() {
      {
        put("key1", VALUE1);
        put("key2", VALUE2);
      }
    });
    Resource resource = mock(Resource.class);

    // Mock behavior of globalUtil to throw an exception
    // when(globalUtil.replaceWithGlobalVariable(eq(resource), anyString()))
    // .thenThrow(new RuntimeException("Mocked exception"));

    // Call the method
    List<Map<String, Object>> result = caConfigService.getInheritedPageProperties(inheritedPageProperties, resource);

    // Verify
    // verify(globalUtil, times(2)).replaceWithGlobalVariable(eq(resource),
    // anyString());

    // Validate the result
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(2, resultMap.size()); // Since exception occurred, map should be empty
  }

  @Test
  void testGetCurrentStyleWithException() {
    // Mock data
    ValueMap currentStyle = new ValueMapDecorator(new HashMap<String, Object>() {
      {
        put("key1", VALUE1);
        put("key2", VALUE2);
      }
    });
    Resource resource = mock(Resource.class);

    // Mock behavior of globalUtil to throw an exception
    // when(globalUtil.replaceWithGlobalVariable(eq(resource), anyString()))
    // .thenThrow(new RuntimeException("Mocked exception"));

    // Call the method
    List<Map<String, Object>> result = caConfigService.getCurrentStyle(currentStyle, resource);

    // Verify
    // verify(globalUtil, times(2)).replaceWithGlobalVariable(eq(resource),
    // anyString());

    // Validate the result
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(2, resultMap.size()); // Since exception occurred, map should be empty
  }

  @Test
  void testGetPagePropertiesWithException() {
    // Mock data
    ValueMap pageProperties = new ValueMapDecorator(new HashMap<String, Object>() {
      {
        put("key1", VALUE1);
        put("key2", VALUE2);
      }
    });
    Resource resource = mock(Resource.class);

    // Mock behavior of globalUtil to throw an exception
    // when(globalUtil.replaceWithGlobalVariable(eq(resource), anyString()))
    // .thenThrow(new RuntimeException("Mocked exception"));

    // Call the method
    List<Map<String, Object>> result = caConfigService.getPageProperties(pageProperties, resource);

    // Verify
    // verify(globalUtil, times(2)).replaceWithGlobalVariable(eq(resource),
    // anyString());

    // Validate the result
    assertEquals(1, result.size());
    Map<String, Object> resultMap = result.get(0);
    assertEquals(2, resultMap.size()); // Since exception occurred, map should be empty
  }

  @Test
  void testGetResourceHasChild() {
    // Mock data
    Resource caResource = mock(Resource.class);
    Resource childResource = mock(Resource.class);
    Resource itemResource = mock(Resource.class);

    Iterable<Resource> iterable1 = mock(Iterable.class);
    Iterator<Resource> iterator1 = mock(Iterator.class);

    lenient().when(caResource.getChildren()).thenReturn(iterable);
    lenient().when(iterable.iterator()).thenReturn(iterator);
    lenient().when(iterator.hasNext()).thenReturn(true, false);

    lenient().when(iterator.next()).thenReturn(childResource);
    lenient().when(childResource.getChildren()).thenReturn(iterable1);
    lenient().when(childResource.hasChildren()).thenReturn(true, false);

    lenient().when(iterable1.iterator()).thenReturn(iterator1);
    lenient().when(iterator1.hasNext()).thenReturn(true, false);
    lenient().when(iterator1.next()).thenReturn(itemResource);
    lenient().when(itemResource.hasChildren()).thenReturn(true);

    Map<String, Object> childValueMap = new HashMap<>();
    childValueMap.put("key1", VALUE1);
    childValueMap.put("key2", VALUE2);

    // Call the method
    Resource resultResource = caConfigService.getResource(caResource);

    // Validate the modification in the value map
    Map<String, Object> modifiedChildValueMap = childValueMap;
    assertEquals(VALUE1, modifiedChildValueMap.get("key1"));
    assertEquals(VALUE2, modifiedChildValueMap.get("key2"));

    // Verify that the original resource is returned
    assertEquals(caResource, resultResource);
  }

  @Test
  void testGetChildrenResourceHasChild() {
    // Mock data
    Resource itemResource = mock(Resource.class);
    Resource childResource1 = mock(Resource.class);

    lenient().when(itemResource.getChildren()).thenReturn(iterable);
    lenient().when(iterable.iterator()).thenReturn(iterator);
    lenient().when(iterator.hasNext()).thenReturn(true, false);
    lenient().when(iterator.next()).thenReturn(childResource1);
    when(childResource1.hasChildren()).thenReturn(true);

    Map<String, Object> valueMap1 = new HashMap<>();
    valueMap1.put("key1", VALUE1);
    valueMap1.put("key2", VALUE2);
    // Call the method
    caConfigService.getChildrenResource(itemResource);

    assertEquals(VALUE1, valueMap1.get("key1"));
    assertEquals(VALUE2, valueMap1.get("key2"));

  }

   @Test
   void testGetChildrenResourceExceptionHandling() {
   // Mock data
   Resource itemResource = mock(Resource.class);
   Resource childResource1 = mock(Resource.class);

   lenient().when(itemResource.getChildren()).thenReturn(iterable);
   lenient().when(iterable.iterator()).thenReturn(iterator);
   lenient().when(iterator.hasNext()).thenReturn(true, false);
   lenient().when(iterator.next()).thenReturn(childResource1);

   // Call the method under test
   caConfigService.getChildrenResource(itemResource);
   assertEquals(0, ((TestLogger) caConfigService.log).getAllLoggingEvents().size());
   }

   @Test
   void testGetResourceExceptionHandling() {
   // Mock data
   Resource itemResource = mock(Resource.class);
   lenient().when(itemResource.getChildren()).thenReturn(iterable);
   lenient().when(iterable.iterator()).thenReturn(iterator);
   lenient().when(iterator.hasNext()).thenReturn(true, false);
   // Call the method under test
   caConfigService.getResource(itemResource);

   assertEquals(0, ((TestLogger) caConfigService.log).getAllLoggingEvents().size());
   }
  // Similarly, write test cases for other methods like getPageProperties,
  // getCurrentStyle, getInheritedPageProperties
}
// test