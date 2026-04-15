package com.hdfcbank.pws.core.services.impl;

import java.util.Objects;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.dam.api.Asset;
import com.day.cq.dam.scene7.api.constants.Scene7AssetType;
import com.day.cq.dam.scene7.api.constants.Scene7Constants;
import com.google.common.net.UrlEscapers;
import com.hdfcbank.pws.core.services.HDFCDmService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = HDFCDmService.class)
public class HDFCDmServiceImpl implements HDFCDmService {

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	HDFCBankURLConfig hdfcBankURLConfig;
	private static final Logger LOGGER = LoggerFactory.getLogger(HDFCDmServiceImpl.class);

	@SuppressWarnings("java:S3776")
	@Override
	public String getURL(SlingHttpServletRequest req, String imageURL, boolean isWCMDisabled, String imageFormat,String deviceType) {
		String dmServerUrl = "";
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource assetResource = resourceResolver.getResource(imageURL);
			if (assetResource == null) {
				return imageURL;
			}

			Asset asset = assetResource.adaptTo(Asset.class);
			if (asset == null) {
				return imageURL;
			}

			String dmAssetName = asset.getMetadataValue(Scene7Constants.PN_S7_FILE);
			if (dmAssetName == null) {
				return imageURL;
			}

			dmAssetName = UrlEscapers.urlFragmentEscaper().escape(dmAssetName);

			String dmServerPath = asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)
					.equals(Scene7AssetType.IMAGE.getValue())
					|| asset.getMetadataValue(Scene7Constants.PN_S7_TYPE).isEmpty() ? "/is/image/" : "/is/content/";
			String value;
			if (Objects.nonNull(imageFormat) && !imageFormat.isEmpty()) {
				value = imageFormat;
			} else {
				value = "webp-alpha";
			}
			if(hdfcBankURLConfig.getDisableDMDomain()){
				dmServerUrl = (isWCMDisabled)
						? (dmServerPath + dmAssetName)
						: ((hdfcBankURLConfig.getDomainName() + dmServerPath.substring(1)) + dmAssetName + (Literals.FMT + value));

			}else {
				dmServerUrl = (isWCMDisabled)
						? (dmServerPath + dmAssetName)
						: ((asset.getMetadataValue(Scene7Constants.PN_S7_DOMAIN) + dmServerPath.substring(1)) + dmAssetName + (Literals.FMT+ value));
			}
		} catch (RuntimeException e) {
			LOGGER.error("Exception {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return dmServerUrl;
	}

	@Override
	public String getImageFormatURL(String imageURL, boolean isWCMDisabled, String imageFormat) {
		String dmServerUrl = "";
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource assetResource = resourceResolver.getResource(imageURL);
			if (assetResource == null) {
				return imageURL;
			}

			Asset asset = assetResource.adaptTo(Asset.class);
			if (asset == null) {
				return imageURL;
			}

			String dmAssetName = asset.getMetadataValue(Scene7Constants.PN_S7_FILE);
			if (dmAssetName == null) {
				return imageURL;
			}

			dmAssetName = UrlEscapers.urlFragmentEscaper().escape(dmAssetName);

			String dmServerPath = asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)
					.equals(Scene7AssetType.IMAGE.getValue())
					|| asset.getMetadataValue(Scene7Constants.PN_S7_TYPE).isEmpty() ? "/is/image/" : "/is/content/";
			String value;
			if (Objects.nonNull(imageFormat) && !imageFormat.isEmpty()) {
				value = imageFormat;
			} else {
				value = "webp-alpha";
			}
			dmServerUrl = (!isWCMDisabled) ? (dmServerPath + dmAssetName) : (((asset.getMetadataValue(Scene7Constants.PN_S7_DOMAIN)) + (dmServerPath.substring(1))) + dmAssetName + (Literals.FMT+ value));
		} catch (RuntimeException e) {
			LOGGER.error("Exception {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return dmServerUrl;
	}
}