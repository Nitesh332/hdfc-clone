package com.hdfcbank.pws.core.listeners;

import com.day.cq.replication.ReplicationAction;
import com.day.cq.replication.ReplicationActionType;
import com.day.cq.workflow.event.WorkflowEvent;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.MoxVedaAPIService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.event.Event;
import org.osgi.service.event.EventConstants;
import org.osgi.service.event.EventHandler;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;


@Component(service = EventHandler.class, immediate = true, property = {
        EventConstants.EVENT_TOPIC + "=" + ReplicationAction.EVENT_TOPIC })

public class PagePublishEventListener implements EventHandler{
    Logger logger = LoggerFactory.getLogger(this.getClass());

    @Reference
    MoxVedaAPIService moxVedaAPIService;

    @Reference
    MoxVedaConfig moxVedaConfig;

    @Override
    public void handleEvent(Event event) {
        logger.info("event type :: {}",event.getProperty(WorkflowEvent.EVENT_TYPE));
        ReplicationAction action = ReplicationAction.fromEvent(event);
        if (action.getType() == ReplicationActionType.ACTIVATE && moxVedaConfig.isEnabledEvent() && action.getPath().startsWith(moxVedaConfig.getSiteRootPath()) && action.getPath().startsWith("/content/") && !action.getPath().startsWith("/content/dam/") && !action.getPath().startsWith("/content/experience-fragments") && !action.getPath().startsWith("/content/cq:tags")){
            logger.info("Replication action {} occured on {} ", action.getType().getName(), action.getPath());
            moxVedaAPIService.callLanguageAPI(action.getPath(),"0");
        }
    }
}
