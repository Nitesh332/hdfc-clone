package com.hdfcbank.pws.core.listeners;

import java.util.List;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.hdfcbank.pws.core.config.HDFCBankBranchLocatorConfig;
import com.hdfcbank.pws.core.config.HeaderMenuConfig;
import com.hdfcbank.pws.core.services.BranchLocatorCFService;
import org.apache.sling.api.resource.observation.ResourceChange;
import org.apache.sling.api.resource.observation.ResourceChangeListener;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.services.HeaderCasingService;

@Component(service = ResourceChangeListener.class, immediate = true, property = {
		ResourceChangeListener.PATHS + "=/content/dam/hdfcbankpws",
		ResourceChangeListener.CHANGES + "=ADDED", ResourceChangeListener.CHANGES + "=CHANGED",
		ResourceChangeListener.CHANGES + "=REMOVED" })
public class ReplicationOnPublisherEvent implements ResourceChangeListener {
	private static final Logger logger = LoggerFactory.getLogger(ReplicationOnPublisherEvent.class);
	@Reference
	HeaderCasingService headerCasingService;
	@Reference
	HeaderMenuConfig headerMenuConfig;

	@Reference
	BranchLocatorCFService branchLocatorCFService;
	@Reference
	HDFCBankBranchLocatorConfig hdfcBankBranchLocatorConfig;

	@Override
	public void onChange(List<ResourceChange> list) {
		try {
			for (ResourceChange resourceChange : list) {
				String resourcePath = resourceChange.getPath();
				ResourceChange.ChangeType changeType = resourceChange.getType();
				logger.info("Resource Change - Path: {}, Type: {}", resourcePath, changeType);
				switch (changeType) {
				case ADDED:
				case CHANGED:
				case REMOVED:
					logger.debug("Event call");
					if (isLanguages(headerMenuConfig.getCFPath(),resourcePath)) {
						headerCasingService.cashClearMethod();
					}
					if (resourcePath.startsWith(hdfcBankBranchLocatorConfig.getCFBaseUrl())) {
						branchLocatorCFService.getBranchLocatorCFResponse();
					}
					break;
				default:
					break;
				}
			}

		} catch (ServiceException e) {
			logger.error("ReplicationOnPublisherEvent Exception : -> {}", e.getMessage());
		}
	}
	public boolean isLanguages(JsonArray jsonArray, String resourcePath) {
		boolean containsValue = false;
			for (JsonElement element : jsonArray) {
				if (resourcePath.startsWith(element.getAsString())) {
					containsValue = true;
					break;
				}
			}
			return containsValue; // Value not found
	}

}
