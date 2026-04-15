package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.formatURL;

import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import javax.jcr.*;
import com.day.cq.commons.jcr.JcrUtil;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.MoxVedaRequestService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = MoxVedaRequestService.class, immediate = true)
@SuppressWarnings({"AEM-2"})
public class MoxVedaRequestServiceImpl implements MoxVedaRequestService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	MoxVedaConfig moxVedaConfig;
	@Reference
	ResourceHelper resourceHelper;
	@Reference
	HDFCBankURLConfig hdfcBankURLConfig;

	@Override
	public JsonObject storeMoxVedaRequestService(String path) {
		JsonObject response = new JsonObject();
		if (!this.checkValue(path)) {
			return response;
		}
		String pwsUrl="";
		String moxVedaUrl="";
		if(path.startsWith(Literals.BASEURL)) {
			if (path.equalsIgnoreCase(moxVedaConfig.getHomePagePath())) {
				pwsUrl = moxVedaConfig.getHdfcPWSDomainURL();
			} else {
				pwsUrl = formatURL(hdfcBankURLConfig.getInnerPagePath(), path, moxVedaConfig.getHdfcPWSDomainURL());
			}

			if (path.equalsIgnoreCase(moxVedaConfig.getHomePagePath())) {
				moxVedaUrl = moxVedaConfig.getMoxVedaDomainURL();
			} else {
				moxVedaUrl = formatURL(hdfcBankURLConfig.getInnerPagePath(), path, moxVedaConfig.getMoxVedaDomainURL());
			}
		}else {
			pwsUrl=hdfcBankURLConfig.getInnerPagePath()+path+".html";
			moxVedaUrl=hdfcBankURLConfig.getInnerPagePath()+path+".html";
		}
		storeMoxVedaUrl(path, pwsUrl, moxVedaUrl);
		response.addProperty("pwsUrl", pwsUrl);
		response.addProperty("moxVedaUrl", moxVedaUrl);
		return response;
	}

	public boolean checkValue(String rootPath) {
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource pageResource = resourceResolver.resolve(rootPath + "/jcr:content");
			ValueMap valueMap = pageResource.getValueMap();
			if (valueMap.containsKey("enableTranslation")) {
				return Boolean.parseBoolean(valueMap.get("enableTranslation").toString());
			}
		} catch (RuntimeException e) {
			log.error("Exception:- {} ", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return false;
	}

	public void storeMoxVedaUrl(String rootPath, String pwsUrl, String moxVedaUrl) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource cfParentResource = resourceResolver.resolve(moxVedaConfig.apiPath());
			session = resourceResolver.adaptTo(Session.class);
			Node node = cfParentResource.adaptTo(Node.class);
			String input = rootPath;
			if (input.startsWith(HdfcPwsConstants.FORWARD_SLASH)) {
				input = input.substring(1);
			}
			String data = input.replace(HdfcPwsConstants.FORWARD_SLASH, "-");
			if (!node.hasNode(data)) {
				Node addNode = node.addNode(data, JcrConstants.NT_UNSTRUCTURED);
				addNode.setProperty("pwsUrl", pwsUrl);
				addNode.setProperty("moxVedaUrl", moxVedaUrl);
				addNode.setProperty("date", getCurrentDateTime(""));
				session.save();
			} else {
				Node addNode = node.getNode(data);
				if (addNode.hasProperty("date")) {
					addNode.getProperty("date").remove();
					session.save();
					addNode.setProperty("date", getCurrentDateTime(""));
					session.save();
				}
			}
		} catch (RuntimeException | RepositoryException e) {
			log.error("Exception => {} ", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
	}

	public static String getDateStringByTime(String time) throws IllegalArgumentException, NullPointerException {
		Calendar cal = Calendar.getInstance();
		cal.add(Calendar.MINUTE, -Integer.parseInt(time)); // Subtract 30 minutes
		SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSZ");
		return sdf.format(cal.getTime());
	}

	public static String getCurrentDateTime(String timeZone) throws IllegalArgumentException, NullPointerException {
		LocalDateTime now = LocalDateTime.now();
		DateTimeFormatter format = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
		String formatDateTime = "";
		if (timeZone.isEmpty()) {
			formatDateTime = now.format(format);
		} else {
			formatDateTime = now.plusMinutes(Long.parseLong(timeZone)).format(format);
		}
		return formatDateTime;
	}

	public void storePageUrlAsNode(String[] pagePaths) {

		ResourceResolver resourceResolver = null;
		Session session = null;
		try {
			log.info("Starting to store page URLs in DAM node");

			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);


			if (pagePaths == null || pagePaths.length == 0) {
				log.info("No page paths provided to store");
				return;
			}
			@SuppressWarnings("java:S1075")
			String parentPath = "/content/dam/hdfcbankpws/in/en";
			String folderPath = parentPath + "/publish-page-data-cdn";
			String nodePath = folderPath + "/published-page-url";

			// Ensure folder exists
			Node folderNode;
			if (!session.nodeExists(folderPath)) {
				log.info("Folder does not exist, creating folder at {}", folderPath);
				folderNode = JcrUtil.createPath(folderPath, JcrResourceConstants.NT_SLING_ORDERED_FOLDER, session);
			} else {
				folderNode = session.getNode(folderPath);
				log.info("Folder already exists at {}", folderPath);
			}

			// Get or create single node
			Node urlNode;
			if (session.nodeExists(nodePath)) {
				urlNode = session.getNode(nodePath);
				log.info("Using existing node {}", nodePath);
			} else {
				log.info("Creating new node {}", nodePath);
				urlNode = folderNode.addNode("published-page-url", JcrConstants.NT_UNSTRUCTURED);
				urlNode.setProperty("createdAt", Calendar.getInstance());
			}

			// Merge existing URLs
			Set<String> mergedUrls = new LinkedHashSet<>();
			if (urlNode.hasProperty("urls")) {
				for (Value v : urlNode.getProperty("urls").getValues()) {
					mergedUrls.add(v.getString());
				}
				log.info("Existing URLs found: {}", mergedUrls.size());
			}

			Collections.addAll(mergedUrls, pagePaths);
			log.info("Total URLs after merge: {}", mergedUrls.size());

			// Save URLs
			urlNode.setProperty("urls", mergedUrls.toArray(new String[0]));
			session.save();

			log.info("Successfully stored page URLs in {}", nodePath);

		} catch (IllegalStateException | RepositoryException e) {
			log.error("Exception while storing publish page URLs in DAM node", e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
				log.info("ResourceResolver closed");
			}
		}
	}
}
