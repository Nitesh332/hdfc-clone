package com.hdfcbank.pws.core.services.impl;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;

import javax.jcr.Node;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCMailConfig;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.HdfcEmailService;
import com.hdfcbank.pws.core.services.HttpService;
import com.hdfcbank.pws.core.services.MoxVedaAPIService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = MoxVedaAPIService.class, immediate = true)
public class MoxVedaAPIServiceImpl implements MoxVedaAPIService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	MoxVedaConfig moxVedaConfig;
	@Reference
	HttpService httpService;
	@Reference
	ResourceHelper resourceHelper;
	@Reference
	HdfcEmailService hdfcEmailService;

	@Reference
	HDFCMailConfig hdfcMailConfig;

	@Override
	public JsonObject callLanguageAPI(JsonObject requestObject, String nodeName, String apiURl, String authHeaderKey,
			String authHeaderValue, boolean isPWS) {
		JsonObject response = new JsonObject();
		log.debug("Process9 API Request : {}", requestObject);
		Map<String, String> hedersMap = new HashMap<>();
		if (Objects.nonNull(authHeaderKey) && Objects.nonNull(authHeaderValue)) {
			hedersMap.put(authHeaderKey, authHeaderValue);
		}
		if (Objects.nonNull(httpService)) {
			response = httpService.executeHTTPCall(moxVedaConfig.getAPIMethod(), requestObject.toString(), apiURl,
					hedersMap);
		}
		log.debug("Process9 API Response : {}", response);
		if (!response.get("statusCode").getAsString().equals("200")
				|| response.get("response").getAsString().contains("errormessage")) {
			JsonObject responseObject = new JsonObject();
			responseObject.add("REQUEST", requestObject);
			responseObject.add("RESPONSE", response);
			if (hdfcMailConfig.getEnabledEvent()) {
				hdfcEmailService.sendEmail(responseObject);
			}
			storeMoxVedaUrl(requestObject, nodeName, isPWS);
		}
		return response;
	}

	@SuppressWarnings("java:S3776")
	public void storeMoxVedaUrl(JsonObject requestObject, String input, boolean isPWS) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			if (input.isEmpty()) {
				input = "value";
			}
			int value = Integer.parseInt(moxVedaConfig.getCount());
			resourceResolver = resourceHelper.getResourceResolver();
			Resource cfParentResource = resourceResolver.resolve(moxVedaConfig.apiPath());
			session = resourceResolver.adaptTo(Session.class);
			Node node = cfParentResource.adaptTo(Node.class);
			if (input.startsWith(HdfcPwsConstants.FORWARD_SLASH)) {
				input = input.substring(1);
			}
			String data = input.replace(HdfcPwsConstants.FORWARD_SLASH, "-");
			if (!node.hasNode(data)) {
				String uuidValue = UUID.randomUUID().toString();
				Node addNode = node.addNode(uuidValue, JcrConstants.NT_UNSTRUCTURED);
				session.save();
				addNode.setProperty("request", requestObject.toString());
				addNode.setProperty(HdfcPwsConstants.COUNT, "1");
				addNode.setProperty("nodeName", uuidValue);
				if (Objects.nonNull(isPWS)) {
					addNode.setProperty("processNine", isPWS);
				}
				session.save();
			} else {
				Node addNode = node.getNode(data);
				if (addNode.hasProperty(HdfcPwsConstants.COUNT)) {
					Property count = addNode.getProperty(HdfcPwsConstants.COUNT);
					String c = count.getString();
					addNode.getProperty(HdfcPwsConstants.COUNT).remove();

					int a = Integer.parseInt(c);
					if (a != value) {
						a = a + 1;
						addNode.setProperty(HdfcPwsConstants.COUNT, a);
						session.save();
					} else {
						addNode.remove();
						session.save();
					}
				}
			}
		} catch (RuntimeException | RepositoryException e) {
			log.error("Exception==> {} ", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
	}

	public void deleteMoxVedaUrl(String rootPath) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource cfParentResource = resourceResolver.resolve(moxVedaConfig.apiPath());
			session = resourceResolver.adaptTo(Session.class);
			Node node = cfParentResource.adaptTo(Node.class);
			if (node.hasNode(rootPath)) {
				Node addNode = node.getNode(rootPath);
				addNode.remove();
				session.save();
			}
		} catch (RuntimeException | RepositoryException e) {
			log.error("Exception:- {} ", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
	}

}
