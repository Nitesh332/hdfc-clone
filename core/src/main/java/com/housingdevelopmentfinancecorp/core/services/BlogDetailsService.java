package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.BlogDetailsModel;

/**
 * @author Sunny
 *
 */
public interface BlogDetailsService {

	List<BlogDetailsModel> getData(String searchPath, String orderBy, String featured, String count, String related);

}
