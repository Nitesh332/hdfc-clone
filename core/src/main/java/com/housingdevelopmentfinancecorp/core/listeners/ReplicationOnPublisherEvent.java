package com.housingdevelopmentfinancecorp.core.listeners;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.services.OTPService;
import com.housingdevelopmentfinancecorp.core.services.SmtpService;
import org.apache.sling.api.resource.observation.ResourceChange;
import org.apache.sling.api.resource.observation.ResourceChangeListener;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.ValidateRequestService;

@Component(service = ResourceChangeListener.class, immediate = true, property = {
		ResourceChangeListener.PATHS + "=/content/dam/housingdevelopmentfinancecorp/config-fragments",
		ResourceChangeListener.PATHS + "=/content/housingdevelopmentfinancecorp/mail-template",
		ResourceChangeListener.PATHS + "=/content/dam/housingdevelopmentfinancecorp/content-fragments/otp-form-configuration/otpformname",
		ResourceChangeListener.CHANGES + "=ADDED", ResourceChangeListener.CHANGES + "=CHANGED",
		ResourceChangeListener.CHANGES + "=REMOVED" })
public class ReplicationOnPublisherEvent implements ResourceChangeListener {

	private static final Logger logger = LoggerFactory.getLogger(ReplicationOnPublisherEvent.class);

	@Reference
	private ValidateRequestService validateRequestService;

	@Reference
	private SmtpService smtpService;

	@Reference
	private OTPService otpService;

	@Override
	public void onChange(List<ResourceChange> list) {
		try {
			boolean otpStatus = true;
			boolean configFormsStatus = true;
			boolean mailTemplateStatus = true;
			for (ResourceChange resourceChange : list) {
				String resourcePath = resourceChange.getPath();
				ResourceChange.ChangeType changeType = resourceChange.getType();
				logger.info("Resource Change - Path: {}, Type: {}", resourcePath, changeType);
				switch (changeType) {
					case ADDED:
					case CHANGED:
					case REMOVED:
						logger.debug("Event call");
						if(resourcePath.startsWith("/content/dam/housingdevelopmentfinancecorp/config-fragments") && configFormsStatus){
							validateRequestService.getAPIRequest();
							validateRequestService.fetchFormsCFData();
							configFormsStatus = false;
						}else if(resourcePath.startsWith("/content/dam/housingdevelopmentfinancecorp/content-fragments/otp-form-configuration") && otpStatus){
							otpService.emptyOTPServiceFormList();
							otpStatus = false;
						}else if(resourcePath.startsWith("/content/housingdevelopmentfinancecorp/mail-template") && mailTemplateStatus){
							smtpService.emptyTemplateMap();
							mailTemplateStatus = false;
						}
						break;
					default:
						break;
				}
			}

		} catch (ServiceException e) {
            logger.error(HdfcUtility.writeException(e));
        }
    }
}