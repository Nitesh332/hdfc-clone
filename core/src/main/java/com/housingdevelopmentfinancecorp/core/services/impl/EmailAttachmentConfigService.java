package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.HashMap;
import java.util.Map;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.EmailAttachmentService;

@Designate(ocd = EmailAttachmentConfigService.Config.class)
@Component(service = EmailAttachmentService.class, immediate = true)
public class EmailAttachmentConfigService implements EmailAttachmentService {
	private Map<String, String> hdfcConfigMap = new HashMap<>();
	HdfcHomeLoanConstants hdfcHomeLoanConstants;

	@Override
	public Map<String, String> getEmailConfig() {
		return hdfcConfigMap;
	}

	@ObjectClassDefinition(name = "HDFC - SMTP Authoring Configurations")
	public static @interface Config {
		@AttributeDefinition(name = "Email SMTP body", description = "Change the Email H-t paregkh here if required")
		public String htParegkhEmailBody() default "";

		@AttributeDefinition(name = "Business source", description = "Change the business_source here if required")
		public String businessSource() default "";
	}

	@Activate
	@Modified
	public void activate(EmailAttachmentConfigService.Config config) {
		hdfcConfigMap.put("ht_paregkhBody", config.htParegkhEmailBody());
		hdfcConfigMap.put("businessSources", config.businessSource());
	}
}
