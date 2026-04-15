package com.hdfcbank.pws.core.listeners;

import com.day.cq.replication.ReplicationEvent;
import com.hdfcbank.pws.core.services.DispatcherFlushService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.event.Event;
import org.osgi.service.event.EventConstants;
import org.osgi.service.event.EventHandler;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.day.cq.replication.ReplicationAction;
import com.day.cq.replication.ReplicationActionType;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.services.MoxVedaRequestService;
import javax.jcr.RepositoryException;
@Component(service = EventHandler.class, immediate = true, property = {
		EventConstants.EVENT_TOPIC + "=" + ReplicationAction.EVENT_TOPIC ,
		EventConstants.EVENT_TOPIC + "="+ ReplicationEvent.EVENT_TOPIC})

public class PagePublishEventListener implements EventHandler {
	Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	MoxVedaRequestService moxVedaRequestService;

	@Reference
	MoxVedaConfig moxVedaConfig;

	@Reference
	DispatcherFlushService dispatcherFlushService;

	@Override
	public void handleEvent(Event event) {
		logger.debug("Handle event method start");
		ReplicationAction action = ReplicationAction.fromEvent(event);
		if ((action.getType() == ReplicationActionType.ACTIVATE && moxVedaConfig.isEnabledEvent()
				&& action.getPath().startsWith(moxVedaConfig.getSiteRootPath())
				&& action.getPath().startsWith("/content/") && !action.getPath().startsWith("/content/dam/")
				&& !action.getPath().startsWith("/content/cq:tags"))||action.getPath().startsWith("/content/experience-fragments")) {
			logger.debug("Replication action {} occured on {} ", action.getType().getName(), action.getPath());
			moxVedaRequestService.storeMoxVedaRequestService(action.getPath());
		}
		if (action.getType() == ReplicationActionType.ACTIVATE && (action.getPath().startsWith("/content/hdfcbankpws/in/en")
				|| action.getPath().startsWith("/content/dam/hdfcbankpws"))) {
			try {
				moxVedaRequestService.storePageUrlAsNode(action.getPaths());
			} catch (RepositoryException e) {
				logger.error("Handle event method start");
			}

			if (action.getType() == ReplicationActionType.ACTIVATE && (action.getPath().startsWith("/content/hdfcbankpws/in/en")
					|| action.getPath().startsWith("/content/dam/hdfcbankpws"))) {
				dispatcherFlushService.flushApi();
			}
		}
	}
}
