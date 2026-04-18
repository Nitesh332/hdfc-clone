package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.TestimonialModel;

public interface TestimonialDetailsService {
	List<TestimonialModel> getTestimonialDetailsService(String path, ResourceHelper resourceHelper, String asc_desc,
			String uploadDate);
}
