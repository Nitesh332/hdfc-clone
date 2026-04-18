package com.housingdevelopmentfinancecorp.core.models.impl;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import javax.annotation.PostConstruct;

import org.apache.commons.lang.StringUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.apache.sling.models.factory.ModelFactory;

import com.adobe.cq.wcm.core.components.models.Image;
import com.housingdevelopmentfinancecorp.core.models.ByLine;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = { ByLine.class }, resourceType = {
		ByLineImpl.RESOURCE_TYPE }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ByLineImpl implements ByLine {

	protected static final String RESOURCE_TYPE = "housingdevelopmentfinancecorp/components/byline";

	private Image image;

	@Self
	private SlingHttpServletRequest request;

	@OSGiService
	private ModelFactory modelFactory;

	@ValueMapValue
	private String name;

	@ValueMapValue
	private List<String> occupations;

	@Override
	public String getName() {
		return name;
	}

	@Override
	public List<String> getOccupations() {
		if (occupations != null) {
			Collections.sort(occupations);
			return new ArrayList<>(occupations);
		} else {
			return Collections.emptyList();
		}
	}

	@Override
	public boolean isEmpty() {
		final Image componentImage = getImage();

		if (StringUtils.isBlank(name)||(occupations == null || occupations.isEmpty())||(componentImage == null || StringUtils.isBlank(componentImage.getSrc()))) {
			// Name is missing, but required
			return true;
		}
		return false;
	}

	private Image getImage() {
		// Figure out how to populate the image variable!
		return image;
	}

	@PostConstruct
	void init() {
		image = modelFactory.getModelFromWrappedRequest(request, request.getResource(), Image.class);
	}
}
