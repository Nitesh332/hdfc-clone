package com.housingdevelopmentfinancecorp.core.models;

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

import com.housingdevelopmentfinancecorp.core.services.BlogDetailsService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

/**
 * @author Naresh.Gounder
 *
 */

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BlogsSlingModel {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@OSGiService
	ResourceHelper resourceHelper;

	@OSGiService
	BlogDetailsService blogDetailsService;

	@Default(values = "")
	@Inject
	String searchpath;

	@Default(values = "")
	@Inject
	String count;

	@Default(values = "")
	@Inject
	String related;

	@Default(values = "")
	@Inject
	String featured;

	@Default(values = "")
	@Inject
	String orderBy;

	List<BlogDetailsModel> blogsDataList = new ArrayList<>();

	public List<BlogDetailsModel> getBlogsDataList() {
		return blogsDataList;
	}

	@PostConstruct
	public void activate() {

		logger.debug("BlogsSlingModel activate Method Start:");
		logger.debug("Request Parameter: searchpath - {}", searchpath);
		logger.debug("Request Parameter: count - {}", count);
		logger.debug("Request Parameter: related - {}", related);
		logger.debug("Request Parameter: featured - {}", featured);
		logger.debug("Request Parameter: orderBy - {}", orderBy);

		if (orderBy.equals("")) {
			orderBy = "asc";
		}

		try {
			blogsDataList = blogDetailsService.getData(searchpath, orderBy, featured, count, related);

		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}

		logger.debug("Respone blogsDataList size - {}", blogsDataList.size());
		logger.debug("BlogsSlingModel activate Method Ends:");
	}
}
