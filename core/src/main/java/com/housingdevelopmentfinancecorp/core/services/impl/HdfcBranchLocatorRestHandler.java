package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.util.Iterator;
import java.util.Set;

import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.osgi.services.HttpClientBuilderFactory;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanServiceMethod;
import com.housingdevelopmentfinancecorp.core.services.RequestHandler;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = RequestHandler.class, immediate = true)
public class HdfcBranchLocatorRestHandler extends AbstractRequestHandler implements RequestHandler {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	ResourceHelper resourceHelper;

	@Reference
	private HttpClientBuilderFactory httpClientBuilderFactory;

	@Override
	public String getHTTPMethod() {
		return HdfcHomeLoanServiceMethod.BRANCH_LOCATOR_REST_API.getHTTPMethod();
	}

	@Override
	public String getMethodName() {
		return HdfcHomeLoanServiceMethod.BRANCH_LOCATOR_REST_API.getMethodName();
	}

	public String getURL() {
		return HdfcHomeLoanServiceMethod.BRANCH_LOCATOR_REST_API.getMethodURL();
	}

	@Override
	public JsonObject send(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServiceException, IOException {

		logger.debug("HdfcBranchLocatorRestHandler - send method starts:");
		PrintWriter out = response.getWriter();
		JsonObject jsonObject = new JsonObject();
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			HttpClientBuilder builder = httpClientBuilderFactory.newBuilder();
			RequestConfig requestConfig = RequestConfig.custom()
					.setConnectTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT)
					.setSocketTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT).build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpClient client = builder.build();

			HttpGet getResquest = new HttpGet("https://homeloans.hdfc.bank.in/branch-locator-rest-api");
			HttpResponse httpResponse = client.execute(getResquest);
			StringBuilder responseJsonString;
			try (BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())))) {
				String output;
				responseJsonString = new StringBuilder();

				while ((output = br.readLine()) != null) {
					responseJsonString.append(output);
				}
			}
			String updatedResponseString = handleResponse(responseJsonString.toString(), response);
			JsonParser parser = new JsonParser();
			JsonObject updatedResponse = new JsonObject();

			if (parser.parse(updatedResponseString) instanceof JsonArray) {
				updatedResponse.add("data", new JsonParser().parse(updatedResponseString).getAsJsonArray());

			}
			JsonArray rspArray = updatedResponse.get("data").getAsJsonArray();

			for (JsonElement jsonElement : rspArray) {

				JsonObject jsonObject1 = jsonElement.getAsJsonObject();

				Resource cfParentResc = resourceResolver.resolve(HdfcHomeLoanConstants.CF_PARENT_RESC);
				Resource templateOrModelRsc = resourceResolver.getResource(HdfcHomeLoanConstants.TEMPLATE_OR_MODEL_RSC);

				FragmentTemplate tpl = templateOrModelRsc.adaptTo(FragmentTemplate.class);
				ContentFragment newFragment = tpl.createFragment(cfParentResc,
						jsonObject1.get("Title").getAsString().toLowerCase().replaceAll("[^a-zA-Z0-9]", ""),
						jsonObject1.get("Title").getAsString());
				Set<?> s = jsonObject1.keySet();

				Iterator<?> i = s.iterator();
				do {
					String n = i.next().toString();
					ContentElement element = newFragment.getElement(n);
					element.setContent(jsonObject1.get(n).getAsString(), "text/plain");
				} while (i.hasNext());

				resourceResolver.commit();
			}

			out.println("" + updatedResponse);
		} catch (Exception e) {
			hdfcHomeLoanLoggerService.loggerException(e);
			logger.error("Exception ", e);
		} finally {
			if (resourceResolver != null && resourceResolver.isLive()) {
				resourceResolver.close();
			}
		}

		logger.debug("HdfcBranchLocatorRestHandler - send method ends:");
		return jsonObject;
	}
}
