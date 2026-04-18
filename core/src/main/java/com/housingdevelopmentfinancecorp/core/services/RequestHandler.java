package com.housingdevelopmentfinancecorp.core.services;

import java.io.IOException;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.osgi.framework.ServiceException;

import com.google.gson.JsonObject;

public interface RequestHandler {
	public String getMethodName();

	// Sends POST Request
	public JsonObject send(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServiceException, IOException;

	// Sends GET Request
	public JsonObject callGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws IOException, ServiceException;

	public String getHTTPMethod();
}
