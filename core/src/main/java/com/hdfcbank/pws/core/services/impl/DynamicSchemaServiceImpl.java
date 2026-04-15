package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.formatURL;
import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;
import static com.hdfcbank.pws.core.utils.QueryUtility.siteNavigationResponse;

import java.time.Year;
import java.util.List;
import java.util.Objects;

import javax.jcr.*;

import com.day.cq.commons.jcr.JcrConstants;
import com.hdfcbank.pws.core.config.CanonicalUrlConfig;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.DynamicSchemaService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = DynamicSchemaService.class, immediate = true)
public class DynamicSchemaServiceImpl implements DynamicSchemaService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	ResourceHelper resourceHelper;

	@Reference
	HDFCBankURLConfig hdfcBankURLConfig;

	@Reference
	CanonicalUrlConfig canonicalUrlConfig;

	@SuppressWarnings("java:S3776")
	@Override
	public String getSiteNavigationData(String rootPath, SlingHttpServletRequest request) {
		ResourceResolver resourceResolver = null;
		Session session = null;
		JsonObject jsonMainObject = new JsonObject();
		JsonArray jsonArray = new JsonArray();
		StringBuilder str = new StringBuilder();
		String domainName = canonicalUrlConfig.getDomain();
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			session = resourceResolver.adaptTo(Session.class);
			if (!rootPath.isEmpty()) {
				List<String> fetch = fetchAssetList(
						executeQuery(siteNavigationResponse(rootPath.replace(Literals.DynamicSchema.SLASH_JCR_CONTENT, "")), session));
				if (!fetch.isEmpty()) {
					str.append(Literals.DynamicSchema.SCRIPT_TYPE_APPLICATION_LD_JSON);
					jsonMainObject.addProperty(Literals.DynamicSchema.CONTEXT, Literals.DynamicSchema.HTTP_SCHEMA_ORG);
					jsonMainObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "ItemList");
					int count = 1;
					for (String path : fetch) {
						String fullUrl=formatURL(hdfcBankURLConfig.getInnerPagePath(), path, domainName);

						Resource resource = resourceResolver.getResource(path + Literals.DynamicSchema.SLASH_JCR_CONTENT);
						if (resource != null) {
							Node node = resource.adaptTo(Node.class);
							if (node != null) {
								Property titleProperty = node.hasProperty(JcrConstants.JCR_TITLE) ? node.getProperty(JcrConstants.JCR_TITLE)
										: null;
								String title = Objects.isNull(titleProperty) ? "" : titleProperty.getString();
								Property descriptionProperty = node.hasProperty(JcrConstants.JCR_DESCRIPTION)
										? node.getProperty(JcrConstants.JCR_DESCRIPTION)
										: null;
								String description = Objects.isNull(descriptionProperty) ? ""
										: descriptionProperty.getString();
								JsonObject jsonObject = new JsonObject();
								jsonObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "SiteNavigationElement");
								jsonObject.addProperty("position", count);
								jsonObject.addProperty("name", title);
								jsonObject.addProperty(Literals.DynamicSchema.DESCRIPTION, description);
								jsonObject.addProperty("url", fullUrl.replace("/en",""));

								jsonArray.add(jsonObject);
								count++;
							}
						}
					}
					jsonMainObject.add("itemListElement", jsonArray);
					str.append(jsonMainObject);
					str.append(Literals.DynamicSchema.SCRIPT);
				}
			}

		} catch (RepositoryException | RuntimeException e) {
			log.error("SiteNavigationElement Schema Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
			if (session != null && session.isLive()) {
				session.logout();
			}
		}
		return str.toString();
	}

	@Override
	public String getLoanSchemaData(String rootPath, SlingHttpServletRequest request) {
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		StringBuilder schemaBuilder = new StringBuilder();
		String domainName = canonicalUrlConfig.getDomain();
		try {
			schemaBuilder.append(Literals.DynamicSchema.SCRIPT_TYPE_APPLICATION_LD_JSON);
			int year = Year.now().getValue();
			if (rootPath != null) {
				String fullUrl=formatURL(hdfcBankURLConfig.getInnerPagePath(), rootPath.replace(Literals.DynamicSchema.SLASH_JCR_CONTENT, ""), domainName);
				Resource resource = resourceResolver.getResource(rootPath);
				Node node = resource.adaptTo(Node.class);
				Property titleProperty = node.hasProperty(JcrConstants.JCR_TITLE) ? node.getProperty(JcrConstants.JCR_TITLE) : null;
				String title = Objects.isNull(titleProperty) ? "" : titleProperty.getString();
				Property descriptionProperty = node.hasProperty(JcrConstants.JCR_DESCRIPTION) ? node.getProperty(JcrConstants.JCR_DESCRIPTION)
						: null;
				String description = Objects.isNull(descriptionProperty) ? "" : descriptionProperty.getString();
				JsonObject schemaObject = new JsonObject();
				schemaObject.addProperty(Literals.DynamicSchema.CONTEXT, "http://schema.org/");
				schemaObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "LoanOrCredit");

				JsonObject logoObject = new JsonObject();
				logoObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "ImageObject");
				logoObject.addProperty("contentUrl", domainName + HdfcPwsConstants.LOGO);
				logoObject.addProperty("copyrightYear", year);
				schemaObject.add("logo", logoObject);

				schemaObject.addProperty("provider", "HDFC Bank Ltd.");
				schemaObject.addProperty("serviceArea", "India");
				schemaObject.addProperty(Literals.DynamicSchema.DESCRIPTION, description);
				schemaObject.addProperty(Literals.DynamicSchema.MAIN_ENTITY_OF_PAGE, fullUrl.replace("/en",""));
				schemaObject.addProperty("name", title);

				JsonObject actionObject = new JsonObject();
				actionObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "Action");
				actionObject.addProperty(Literals.DynamicSchema.DESCRIPTION, description);
				actionObject.addProperty(Literals.DynamicSchema.MAIN_ENTITY_OF_PAGE, fullUrl.replace("/en",""));
				actionObject.addProperty("name", "Apply Online");
				schemaObject.add("potentialAction", actionObject);

				JsonArray availableChannelArray = new JsonArray();
				availableChannelArray.add("Internet");
				availableChannelArray.add("In Branch");
				schemaObject.add("availableChannel", availableChannelArray);
				schemaBuilder.append(schemaObject);
				schemaBuilder.append(Literals.DynamicSchema.SCRIPT);
			}
		} catch (RuntimeException |RepositoryException e) {
			log.error("LoanSchemaData Schema Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return schemaBuilder.toString();
	}

	@Override
	public String getBankAccountSchemaData() {
		StringBuilder schemaBuilder = new StringBuilder();
		schemaBuilder.append(Literals.DynamicSchema.SCRIPT_TYPE_APPLICATION_LD_JSON);
		JsonObject jsonObject = new JsonObject();
		jsonObject.addProperty(Literals.DynamicSchema.CONTEXT, Literals.DynamicSchema.HTTP_SCHEMA_ORG);
		jsonObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "BankAccount");
		jsonObject.addProperty("url", "Sub-Category URL");
		jsonObject.addProperty("brand", Literals.BRAND_NAME);
		jsonObject.addProperty(Literals.DynamicSchema.DESCRIPTION, "Description of your product or service");
		schemaBuilder.append(jsonObject);
		schemaBuilder.append(Literals.DynamicSchema.SCRIPT);
		return schemaBuilder.toString();
	}

	@Override
	public String getFinancialProductSchemaData(String rootPath, SlingHttpServletRequest request) {
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		StringBuilder schemaBuilder = new StringBuilder();
		String domainName = canonicalUrlConfig.getDomain();

		try {
			schemaBuilder.append(Literals.DynamicSchema.SCRIPT_TYPE_APPLICATION_LD_JSON);
			if (rootPath != null) {
				String fullUrl=formatURL(hdfcBankURLConfig.getInnerPagePath(), rootPath.replace(Literals.DynamicSchema.SLASH_JCR_CONTENT, ""), domainName);
				Resource resource = resourceResolver.getResource(rootPath);
				Node node = resource.adaptTo(Node.class);
				Property titleProperty = node.hasProperty(JcrConstants.JCR_TITLE) ? node.getProperty(JcrConstants.JCR_TITLE) : null;
				String title = Objects.isNull(titleProperty) ? "" : titleProperty.getString();
				Property descriptionProperty = node.hasProperty(JcrConstants.JCR_DESCRIPTION) ? node.getProperty(JcrConstants.JCR_DESCRIPTION)
						: null;
				String description = Objects.isNull(descriptionProperty) ? "" : descriptionProperty.getString();
				JsonObject schemaObject = new JsonObject();
				schemaObject.addProperty(Literals.DynamicSchema.CONTEXT, Literals.DynamicSchema.HTTP_SCHEMA_ORG);
				schemaObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "FinancialProduct");
				schemaObject.addProperty("name", title);
				schemaObject.addProperty("url", fullUrl.replace("/en",""));

				JsonObject mainEntityObject = new JsonObject();
				mainEntityObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "WebPage");
				mainEntityObject.addProperty("@id", fullUrl.replace("/en",""));
				schemaObject.add(Literals.DynamicSchema.MAIN_ENTITY_OF_PAGE, mainEntityObject);

				JsonObject brokerObject = new JsonObject();
				brokerObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "Organization");
				brokerObject.addProperty("name", Literals.BRAND_NAME);
				brokerObject.addProperty("url", fullUrl.replace("/en",""));
				brokerObject.addProperty("logo", domainName + HdfcPwsConstants.LOGO);
				schemaObject.add("broker", brokerObject);

				schemaObject.addProperty(Literals.DynamicSchema.DESCRIPTION, description);
				schemaBuilder.append(schemaObject);
				schemaBuilder.append(Literals.DynamicSchema.SCRIPT);
			}
		} catch (RuntimeException | RepositoryException e) {
			log.error("FinancialProduct Schema Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return schemaBuilder.toString();
	}

	@Override
	public String getWebPageschemaData(String rootPath, SlingHttpServletRequest request) {
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		StringBuilder schemaBuilder = new StringBuilder();
		String domainName = canonicalUrlConfig.getDomain();
		String domainSlash = canonicalUrlConfig.getCanonicalUrl();

		try {
			schemaBuilder.append("<script type=\"application/ld+json\">");
			if (rootPath != null) {
				String fullUrl=formatURL(hdfcBankURLConfig.getInnerPagePath(), rootPath.replace(Literals.DynamicSchema.SLASH_JCR_CONTENT, ""), domainName);
				Resource resource = resourceResolver.getResource(rootPath);
				Node node = resource.adaptTo(Node.class);
				Property titleProperty = node.hasProperty(JcrConstants.JCR_TITLE) ? node.getProperty(JcrConstants.JCR_TITLE) : null;
				String title = Objects.isNull(titleProperty) ? "" : titleProperty.getString();
				Property descriptionProperty = node.hasProperty(JcrConstants.JCR_DESCRIPTION) ? node.getProperty(JcrConstants.JCR_DESCRIPTION) : null;
				String description = Objects.isNull(descriptionProperty) ? "" : descriptionProperty.getString();

				// Create the schema JSON object
				JsonObject schemaObject = new JsonObject();
				schemaObject.addProperty("@context", "http://schema.org");
				schemaObject.addProperty("@type", "WebPage");
				schemaObject.addProperty("name", title); // Page title as name
				schemaObject.addProperty("url", fullUrl.replace("/en","")); // Full URL of the page
				schemaObject.addProperty("description", description); // Page description

				// Create publisher object (Organization)
				JsonObject publisherObject = new JsonObject();
				publisherObject.addProperty("@type", "Organization");
				publisherObject.addProperty("name", Literals.BRAND_NAME);
				publisherObject.addProperty("url",domainSlash);


				// Add the publisher object to the schema
				schemaObject.add("publisher", publisherObject);


				// Append the formatted JSON to the schemaBuilder
				schemaBuilder.append(schemaObject);
				schemaBuilder.append("</script>");
			}
		} catch (RuntimeException | RepositoryException e) {
			log.error("Web Page Schema Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}
		return schemaBuilder.toString();
	}

}
