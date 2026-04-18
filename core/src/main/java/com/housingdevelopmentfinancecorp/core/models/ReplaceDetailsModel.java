package com.housingdevelopmentfinancecorp.core.models;

import javax.annotation.PostConstruct;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.RequestAttribute;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ReplaceDetailsModel {

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@RequestAttribute
	@Default(values = "")
	private String replaceStr;

	@RequestAttribute
	@Default(values = "")
	private String replaceValue;

	public String getReplaceValue() {
		return replaceValue;
	}

	@PostConstruct
	public void init() {

		try {
			String[] a = replaceStr.split(",");
			replaceValue = replaceValue.replace(a[0], a[1]);
		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
	}

}
