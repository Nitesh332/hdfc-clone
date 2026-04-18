package com.housingdevelopmentfinancecorp.core.models;

/**
 * @author Naresh.Gounder
 *
 */

import java.util.ArrayList;
import java.util.List;

import javax.annotation.PostConstruct;
import javax.inject.Inject;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.HeaderMenuDetailsService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HeaderMenuDetailsModel {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	HeaderMenuDetailsService headerLoanProductDetailsService;

	@Default(values = "")
	@Inject
	String searchpath;

	List<HeaderMenuModel> headerLoanProductModel = new ArrayList<>();

	public List<HeaderMenuModel> getHeaderMenuModel() {
		return headerLoanProductModel;
	}

	@PostConstruct
	public void activate() {

		logger.debug("Header Loan Product Details Model activate Method Start ");
		logger.debug("Request Parameter: searchpath - {}", searchpath);

		try {
			headerLoanProductModel = headerLoanProductDetailsService.getHeaderLoanProductDetails(searchpath,
					resourceHelper);

		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("Header Loan Product Details Model activate Method End");
	}

}
