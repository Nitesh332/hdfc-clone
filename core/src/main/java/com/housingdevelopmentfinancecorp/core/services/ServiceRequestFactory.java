package com.housingdevelopmentfinancecorp.core.services;

import java.io.Serializable;

public interface ServiceRequestFactory extends Serializable {
	public RequestHandler getRequestHandler(String methodName);
}