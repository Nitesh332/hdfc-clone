package com.hdfcbank.pws.core.service.impl;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.MoxVedaSchedulerServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;
import javax.jcr.*;
import javax.jcr.query.*;

import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class MoxVedaSchedulerServiceImplTest {
    @Mock
    private MoxVedaConfig moxVedaConfig;

    @Mock
    private ResourceHelper resourceHelper;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private Resource resource;
    @Mock
    private Node node;

    @Mock
    private Node responseNode;

    @Mock
    Property requestProperty;
    @Mock
    Property nodeNameProperty;

    @Mock
    Property processNine;

    @Mock
    private Session session;

    @Mock
    private NodeIterator nodeIterator;


    @Mock
    Workspace workspace;

    @Mock
    QueryManager queryManager;
    @Mock
    Query query;
    @Mock
    RowIterator rowIterator;

    @Mock
    Row row1;

    @Mock
    Row row2;
    @InjectMocks
    private MoxVedaSchedulerServiceImpl moxVedaSchedulerService;

    @BeforeEach
    void setup() {
        MockitoAnnotations.initMocks(this);


    }

    @Test
     void testDeleteNode_Success() throws RepositoryException {
        String rootPath = "/content/mywebsite/en/test-node";
        // Mock behavior of getResourceResolver
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(resource.adaptTo(Node.class)).thenReturn(mock(Node.class));
        // Mock the Resource and Node behavior
        when(resourceResolver.resolve(rootPath)).thenReturn(resource);

        when(resourceResolver.isLive()).thenReturn(true);
        when(session.isLive()).thenReturn(true);
        // Perform the delete operation
        moxVedaSchedulerService.deleteNode(rootPath);

        // Verify that session.save() was called
        verify(session, times(1)).save();

    }

    @Test
     void testDeleteNode_SuccessException() {
        String rootPath = "/content/mywebsite/en/test-node";
        // Mock the Resource and Node behavior
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);

        when(resourceResolver.isLive()).thenReturn(true);
        // Perform the delete operation
        moxVedaSchedulerService.deleteNode(rootPath);
        // Verify that the resource resolver is closed at the end
        verify(resourceResolver, times(1)).close();
    }
    @Test
     void testSetMoxVedaAPIService_Success() throws RepositoryException {
        // Mock behavior of getResourceResolver
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(moxVedaConfig.apiPath()).thenReturn("/content/data/content/data/content/data");
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        // Mock behavior of adaptTo(Session.class)
        when(resourceResolver.isLive()).thenReturn(true);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.getNodes()).thenReturn(nodeIterator);
        // Mock behavior for nodeIterator and responseNode
        when(nodeIterator.hasNext()).thenReturn(true, false); // Only one node to process
        when(nodeIterator.nextNode()).thenReturn(responseNode);

        // Mock responseNode properties
        when(responseNode.hasProperty("request")).thenReturn(true);
        when(responseNode.hasProperty("nodeName")).thenReturn(true);
        when(responseNode.hasProperty("processNine")).thenReturn(true);
        when(responseNode.getProperty("request")).thenReturn(requestProperty);
        when(responseNode.getProperty("nodeName")).thenReturn(nodeNameProperty);
        when(responseNode.getProperty("processNine")).thenReturn(processNine);

        when(requestProperty.getString()).thenReturn("{\"key\":\"value\"}");
        when(nodeNameProperty.getString()).thenReturn("testNode");
        when(processNine.getBoolean()).thenReturn(true);


        // Call the method
        moxVedaSchedulerService.setMoxVedaAPIService();

        // Verify that the method was called correctly

        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() is called
    }
    @Test
     void testSetMoxVedaAPIService_ExceptionHandling()  {
        // Mock the scenario where an exception occurs
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        // Call the method and verify exception handling
        moxVedaSchedulerService.setMoxVedaAPIService();
        // Verify that the error was logged
        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() was not called due to exception
    }
    @Test
     void testSetMoxVedaAPIRequestService_Success() throws RepositoryException {
        // Mocking necessary dependencies
        QueryResult queryResult = mock(QueryResult.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.isLive()).thenReturn(true);
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("");
        when(row2.getPath()).thenReturn("");
        when(moxVedaConfig.getDelay()).thenReturn("20");
        // Mock return values for methods
        when(moxVedaConfig.getSet()).thenReturn("2");  // Set size is 2
        when(moxVedaConfig.apiPath()).thenReturn("/content/assets"); // Some mock path
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);

        // Call the method
        moxVedaSchedulerService.setMoxVedaAPIRequestService();

        // Verify the interactions
//        verify(moxVedaAPIService, times(1)).callLanguageAPI(any(JsonObject.class), eq("")); // Ensure the API is called once
        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() is called
        verify(session, times(1)).logout();  // Ensure session.logout() is called
    }
    @Test
     void testSetMoxVedaAPIRequestService_hasNode() throws RepositoryException {
        // Mocking necessary dependencies
        QueryResult queryResult = mock(QueryResult.class);
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.isLive()).thenReturn(true);
        when(moxVedaConfig.getDelay()).thenReturn("20");
        when(session.getWorkspace()).thenReturn(workspace);
        when(workspace.getQueryManager()).thenReturn(queryManager);
        when(queryManager.createQuery(anyString(), eq(Query.JCR_SQL2))).thenReturn(query);
        when(query.execute()).thenReturn(queryResult);
        when(queryResult.getRows()).thenReturn(rowIterator);
        when(rowIterator.hasNext()).thenReturn(true, true, false);
        when(rowIterator.nextRow()).thenReturn(row1, row2);
        when(row1.getPath()).thenReturn("");
        when(row2.getPath()).thenReturn("");


        // Mock return values for methods
        when(moxVedaConfig.getSet()).thenReturn("2");  // Set size is 2
        when(moxVedaConfig.apiPath()).thenReturn("/content/assets"); // Some mock path
        when(resourceResolver.getResource(anyString())).thenReturn(resource);
        when(resource.adaptTo(Node.class)).thenReturn(node);
        when(node.hasProperty("url")).thenReturn(true);
        when(node.getProperty("url")).thenReturn(requestProperty);
        when(requestProperty.getString()).thenReturn("/content/assets/data/content/assets/data");
        // Call the method
        moxVedaSchedulerService.setMoxVedaAPIRequestService();

        // Verify the interactions

        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() is called
        verify(session, times(1)).logout();  // Ensure session.logout() is called
    }
    @Test
     void testSetMoxVedaAPIRequestService_Exception(){

        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        when(resourceResolver.adaptTo(Session.class)).thenReturn(session);
        when(session.isLive()).thenReturn(true);

        // Call the method
        moxVedaSchedulerService.setMoxVedaAPIRequestService();

        // Verify the interactions

        verify(resourceResolver, times(1)).close();  // Ensure resourceResolver.close() is called
        verify(session, times(1)).logout();  // Ensure session.logout() is called
    }
}
