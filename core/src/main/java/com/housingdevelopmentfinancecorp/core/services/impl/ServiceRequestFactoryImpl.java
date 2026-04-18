package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.annotations.ReferenceCardinality;
import org.osgi.service.component.annotations.ReferencePolicy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.RequestHandler;
import com.housingdevelopmentfinancecorp.core.services.ServiceRequestFactory;

@Component(service = ServiceRequestFactory.class, immediate = true)
public class ServiceRequestFactoryImpl implements ServiceRequestFactory {

	private static final long serialVersionUID = 1L;

	private transient Logger log = LoggerFactory.getLogger(getClass());

	private transient Map<String, RequestHandler> requestHandlerMap = new ConcurrentHashMap<>();

	@Override
	public RequestHandler getRequestHandler(String methodName) {
		return requestHandlerMap.get(methodName);
	}

	@Reference(service = RequestHandler.class, bind = "bindHandler", unbind = "unbindHandler", cardinality = ReferenceCardinality.MULTIPLE, policy = ReferencePolicy.DYNAMIC)

	protected void bindHandler(final RequestHandler handler) {
		log.debug("binding {}", handler.getMethodName());
		requestHandlerMap.put(handler.getMethodName(), handler);

	}

	protected void unbindHandler(final RequestHandler handler) {
		requestHandlerMap.remove(handler.getMethodName());
	}

}
