package com.hdfcbank.pws.core.services.impl;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.MoxVedaAPIService;
import com.hdfcbank.pws.core.services.MoxVedaSchedulerService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import static com.hdfcbank.pws.core.services.impl.MoxVedaRequestServiceImpl.getDateStringByTime;
import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = MoxVedaSchedulerService.class, immediate = true)
public class MoxVedaSchedulerServiceImpl implements MoxVedaSchedulerService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	ResourceHelper resourceHelper;

	@Reference
	MoxVedaAPIService moxVedaAPIService;

	@Reference
	MoxVedaConfig moxVedaConfig;

	@SuppressWarnings("java:S3776")
	@Override
	public void setMoxVedaAPIRequestService() {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			String date = getDateStringByTime(moxVedaConfig.getDelay());
			List<String> fetch = fetchAssetList(
					executeQuery(generateStoreDataQuery(moxVedaConfig.apiPath(), date), session));
			int setSize = Integer.parseInt(moxVedaConfig.getSet());
			List<List<String>> chunkedUrls = chunkList(fetch, setSize);
			for (List<String> chunkedUrl : chunkedUrls) {
				JsonArray pwsURLArray = new JsonArray();
				JsonArray moxVedaArray = new JsonArray();
				for (String s : chunkedUrl) {
					Resource resource = resourceResolver.getResource(s);
					Node responseNode = resource.adaptTo(Node.class);
					String url;
					if (responseNode.hasProperty("pwsUrl")) {
						Property propertyUrl = responseNode.getProperty("pwsUrl");
						url = propertyUrl.getString();
						pwsURLArray.add(url);
					}
					if (responseNode.hasProperty("moxVedaUrl")) {
						Property propertyUrl = responseNode.getProperty("moxVedaUrl");
						url = propertyUrl.getString();
						moxVedaArray.add(url);
					}
					deleteNode(s);
				}
				JsonObject requestHdfcPWSObject = new JsonObject();
				requestHdfcPWSObject.add(HdfcPwsConstants.URL, pwsURLArray);
				requestHdfcPWSObject.add(HdfcPwsConstants.LANGUAGES, moxVedaConfig.getLanguages());
				if (Objects.nonNull(moxVedaConfig.getAuthHeaderKey()) && Objects.nonNull(moxVedaConfig.getAuthHeaderValue())) {
					moxVedaAPIService.callLanguageAPI(requestHdfcPWSObject, "", moxVedaConfig.getAPIURL(),
							moxVedaConfig.getAuthHeaderKey(), moxVedaConfig.getAuthHeaderValue(), true);
				}
				JsonObject requestMoxVedaObject = new JsonObject();
				if (moxVedaConfig.getEnabledProcessNinePath()) {
					requestMoxVedaObject.add(HdfcPwsConstants.URL, moxVedaArray);
					requestMoxVedaObject.add(HdfcPwsConstants.LANGUAGES, moxVedaConfig.getLanguages());
					if (Objects.nonNull(moxVedaConfig.getAuthHeaderKey()) && Objects.nonNull(moxVedaConfig.getAuthHeaderValue())) {
						moxVedaAPIService.callLanguageAPI(requestMoxVedaObject, "",
								moxVedaConfig.getProcessNineAPIURL(),
								moxVedaConfig.getProcessNineAuthenticationHeaderKey(),
								moxVedaConfig.getProcessNineAuthenticationHeaderValue(), false);
					}
				}
			}
		} catch (RepositoryException  |RuntimeException e) {
			log.error("Repository or Runtime exception exception occurred: {}", e.getMessage(), e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		log.debug("MoxVedaScheduledTask is now running");
	}

	public static List<List<String>> chunkList(List<String> list, int chunkSize) {
		List<List<String>> chunks = new ArrayList<>();
		for (int i = 0; i < list.size(); i += chunkSize) {
			int end = Math.min(i + chunkSize, list.size());
			chunks.add(new ArrayList<>(list.subList(i, end)));
		}
		return chunks;
	}

	@Override
	public void setMoxVedaAPIService() {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource resource = resourceResolver.getResource(moxVedaConfig.apiPath());
			Node node = resource.adaptTo(Node.class);
			NodeIterator nodeIterator = node.getNodes();
			while (nodeIterator.hasNext()) {

				Node responseNode = nodeIterator.nextNode();
				String request = "";
				String nodeName = "";
				boolean check = true;
				if (responseNode.hasProperty("request") && responseNode.hasProperty("nodeName")
						&& responseNode.hasProperty("processNine")) {
					Property requestProperty = responseNode.getProperty("request");
					Property nodeNameProperty = responseNode.getProperty("nodeName");
					Property checkProperty = responseNode.getProperty("processNine");
					request = requestProperty.getString();
					nodeName = nodeNameProperty.getString();
					check = checkProperty.getBoolean();
				}
				if (!request.isEmpty()) {
					JsonObject jsonObject = JsonParser.parseString(request).getAsJsonObject();
					if (check) {
						moxVedaAPIService.callLanguageAPI(jsonObject, nodeName, moxVedaConfig.getAPIURL(),
								moxVedaConfig.getAuthHeaderKey(), moxVedaConfig.getAuthHeaderValue(), true);
					} else {
						moxVedaAPIService.callLanguageAPI(jsonObject, nodeName, moxVedaConfig.getProcessNineAPIURL(),
								moxVedaConfig.getProcessNineAuthenticationHeaderKey(),
								moxVedaConfig.getProcessNineAuthenticationHeaderValue(), false);
					}
				}
			}
		} catch (RepositoryException | RuntimeException e) {
			log.error("Exception : {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		log.debug("MoxVedaScheduledTask is now running");

	}

	public void deleteNode(String rootPath) {
		if (!rootPath.isEmpty()) {
			ResourceResolver resourceResolver = null;
			Session session = null;
			try {
				resourceResolver = resourceHelper.getResourceResolver();
				Resource cfParentResource = resourceResolver.resolve(rootPath);
				session = resourceResolver.adaptTo(Session.class);
				Node node = cfParentResource.adaptTo(Node.class);
				node.remove();
				session.save();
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
}