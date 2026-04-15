package com.hdfcbank.pws.core.service.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.AwardsServiceImpl;
import com.hdfcbank.pws.core.services.impl.BranchLocatorServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.jcr.*;
import java.util.Iterator;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
@ExtendWith({AemContextExtension.class, MockitoExtension.class})
public class BranchLocatorServiceImplTest {
    public static String ELEMENT_CONTENT="elementContent";
    @Mock
    ResourceHelper resourceHelper;
    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private Resource resource;

    @Mock
    private Node rootNode;

    @Mock
    private Node stateNode1;

    @Mock
    private Node stateNode2;

    @Mock
    private Node cityNode1;

    @Mock
    private Node cityNode2;

    @Mock
    private Node cityNode3;

    @InjectMocks
    BranchLocatorServiceImpl branchLocatorService;

    private static final String TEST_PATH = "/content/geography/states";
    @BeforeEach
    void setUp() throws RepositoryException {
        // Set up the mock behavior before each test
        // 1. Mock the resource resolver and resource
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(TEST_PATH)).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(rootNode);

        // 2. Mock the state nodes iterator (e.g., "California", "Texas")
        NodeIterator stateIterator = mock(NodeIterator.class);
        when(rootNode.getNodes()).thenReturn(stateIterator);
        when(stateIterator.hasNext()).thenReturn(true, true, false); // Returns true twice, then false
        when(stateIterator.nextNode()).thenReturn(stateNode1, stateNode2);

        // 3. Mock the first state and its city nodes
        when(stateNode1.getName()).thenReturn("California");
        NodeIterator californiaCities = mock(NodeIterator.class);
        when(stateNode1.getNodes()).thenReturn(californiaCities);
        when(californiaCities.hasNext()).thenReturn(true, true, false);
        when(californiaCities.nextNode()).thenReturn(cityNode1, cityNode2);

        when(cityNode1.getName()).thenReturn("Los Angeles");
        when(cityNode2.getName()).thenReturn("San Francisco");

        // 4. Mock the second state and its city nodes
        when(stateNode2.getName()).thenReturn("Texas");
        NodeIterator texasCities = mock(NodeIterator.class);
        when(stateNode2.getNodes()).thenReturn(texasCities);
        when(texasCities.hasNext()).thenReturn(true, false);
        when(texasCities.nextNode()).thenReturn(cityNode3);

        when(cityNode3.getName()).thenReturn("Austin");
    }

    @Test
    void testCityListSuccess() throws RepositoryException {
        // 1. Call the method under test
        JsonArray result = branchLocatorService.cityList(TEST_PATH);

        // 2. Assertions to verify the result
        assertNotNull(result, "The returned JsonArray should not be null.");
        assertEquals(2, result.size(), "The JsonArray should contain two state objects.");

        // 3. Verify the first object (California)
        JsonObject californiaObject = result.get(0).getAsJsonObject();
        assertNotNull(californiaObject.get("California"), "The object should contain a 'California' key.");

        JsonArray californiaCities = californiaObject.getAsJsonArray("California");
        assertEquals(2, californiaCities.size(), "California should have two cities.");
        assertEquals("Los_Angeles", californiaCities.get(0).getAsString());
    }

}
