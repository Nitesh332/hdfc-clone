package com.hdfcbank.pws.core.services.impl;

import com.day.cq.replication.AgentIdFilter;
import com.day.cq.replication.ReplicationActionType;
import com.day.cq.replication.ReplicationOptions;
import com.day.cq.replication.Replicator;
import com.day.cq.workflow.WorkflowSession;
import com.day.cq.workflow.exec.WorkItem;
import com.day.cq.workflow.exec.WorkflowProcess;
import com.day.cq.workflow.metadata.MetaDataMap;

import com.hdfcbank.pws.core.listeners.ApiFlushEventListener;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Session;

@Component(service = WorkflowProcess.class, immediate = true)
public class ProcessStepImpl implements WorkflowProcess {
    private static final Logger LOG = LoggerFactory.getLogger(ApiFlushEventListener.class);
    @Reference
    ResourceHelper resourceHelper;
    @Reference
    private Replicator replicator;
    /**
     * @param workItem
     * @param workflowSession
     * @param metaDataMap
     */
    @Override
    public void execute(WorkItem workItem, WorkflowSession workflowSession, MetaDataMap metaDataMap) {
       String pagePath =  workItem.getWorkflowData().getPayload().toString();
        triggerFlush(pagePath);

    }
    private void triggerFlush(String path) {
        ResourceResolver resourceResolver=null;
        Session session = null;
        try {
            resourceResolver =resourceHelper.getResourceResolver();
            session =  resourceResolver.adaptTo(Session.class);
            ReplicationOptions opts = new ReplicationOptions();
            opts.setFilter(new AgentIdFilter("flush", "dispatcher"));
            opts.setSynchronous(false);
            replicator.replicate(session, ReplicationActionType.ACTIVATE, path, opts);

            LOG.info("Auto-flushed API cache for: {}", path);

        } catch (Exception e) {
            LOG.error("Failed to trigger flush", e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
    }
}