package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Map;
import java.util.Set;

import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.osgi.services.HttpClientBuilderFactory;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.RequestHandler;

@Component(service = RequestHandler.class, immediate = true)
public class AbstractRequestHandler implements RequestHandler {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	private HttpClientBuilderFactory httpClientBuilderFactory;

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Override
	public String getMethodName() {
		return "abstract";
	}

	@Override
	public JsonObject send(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws ServiceException, IOException {
		logger.debug("Abstract Request Handler send method starts: ");
		try {
			JsonObject requestBody = createRequest(request);
			logger.debug("Abstract Request Handler Request - {}", requestBody);
			String endpoint = request.getResource().getValueMap().get("endpoint").toString();
			HttpClientBuilder builder = httpClientBuilderFactory.newBuilder();
			RequestConfig requestConfig = RequestConfig.custom()
					.setConnectTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT)
					.setSocketTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT).build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpClient client = builder.build();

			HttpPost post = new HttpPost(HdfcHomeLoanConstants.HDFC_LIFE_API_ENDPOINT_URL + endpoint);
			post.addHeader(HdfcHomeLoanConstants.HEADER_CONTENT_TYPE, "application/json");

			post.setEntity(new StringEntity(requestBody.toString()));
			HttpResponse httpResponse = client.execute(post);

			int statusCode = httpResponse.getStatusLine().getStatusCode();

			BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
			String output;
			StringBuilder responseJsonString = new StringBuilder();

			while ((output = br.readLine()) != null) {
				responseJsonString.append(output);
			}

			String updatedResponseString = handleResponse(responseJsonString.toString(), response);

			JsonObject apiResponse = new JsonParser().parse(updatedResponseString).getAsJsonObject();
			JsonObject updatedResponse = new JsonObject();
			if (statusCode != 200 && statusCode != 201) {
				updatedResponse.addProperty("statusCode", httpResponse.getStatusLine().getStatusCode());
				updatedResponse.addProperty("successMsg", "error");
				updatedResponse.add("responseJson", apiResponse);
			} else {
				updatedResponse.addProperty("statusCode", httpResponse.getStatusLine().getStatusCode());
				updatedResponse.addProperty("successMsg", "success");
				updatedResponse.add("responseJson", apiResponse);
			}
			logger.debug("Abstract Request Handler send method ends: ");
			return updatedResponse;
		} catch (IOException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
			return null;
		}
	}

	protected JsonObject createRequest(SlingHttpServletRequest request) {
		return new JsonParser().parse(request.getParameter("data")).getAsJsonObject();
	}

	protected String handleResponse(String responseJsonString) {
		return responseJsonString;
	}

	protected String handleResponse(String responseJsonString, SlingHttpServletResponse response) {
		return handleResponse(responseJsonString, response);
	}

	@Override
	public JsonObject callGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
			throws IOException, ServiceException {

		logger.debug("Abstract Request Handler callGet method start: ");
		HttpClientBuilder builder = httpClientBuilderFactory.newBuilder();
		RequestConfig requestConfig = RequestConfig.custom()
				.setConnectTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT)
				.setSocketTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT).build();
		builder.setDefaultRequestConfig(requestConfig);
		HttpClient client = builder.build();

		JsonObject requestDataBody = createRequest(request);
		JsonObject requestBody = requestDataBody.get("data").getAsJsonObject();
		logger.debug("Abstract Request Handler callGet method Request - {}", requestBody);

		Set<Map.Entry<String, JsonElement>> entries = requestBody.entrySet();
		StringBuilder sb = new StringBuilder();
		for (Map.Entry<String, JsonElement> entry : entries) {
			sb.append(entry.getKey() + "=" + requestBody.get(entry.getKey()).getAsString() + "&");
		}
		String qryparam = "";
		if (sb.length() > 0) {
			qryparam = sb.substring(0, sb.length() - 1);
		}
		HttpGet get = new HttpGet((HdfcHomeLoanConstants.HDFC_LIFE_API_ENDPOINT_URL
				+ request.getResource().getValueMap().get("endpoint").toString() + "?" + qryparam));
		HttpResponse httpResponse = client.execute(get);
		int statusCode = httpResponse.getStatusLine().getStatusCode();
		if (statusCode != 200 && statusCode != 201) {
			if (httpResponse.getStatusLine().getStatusCode() == 401) {
				throw new ServiceException(HdfcHomeLoanConstants.AUTHORIZATION_FAILED);
			} else {
				throw new ServiceException(" Failed HTTP Resonse: " + httpResponse.toString());
			}
		}
		BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
		String output;
		StringBuilder responseJsonString = new StringBuilder();
		while ((output = br.readLine()) != null) {
			responseJsonString.append(output);
		}
		String updatedResponseString = handleResponse(responseJsonString.toString(), response);
		JsonParser parser = new JsonParser();
		JsonObject updatedResponse = new JsonObject();

		if (parser.parse(updatedResponseString) instanceof JsonObject) {
			updatedResponse = new JsonParser().parse(updatedResponseString).getAsJsonObject();
		}

		if (parser.parse(updatedResponseString) instanceof JsonArray) {
			updatedResponse.add("data", new JsonParser().parse(updatedResponseString).getAsJsonArray());
		}
		logger.debug("Abstract Request Handler  callGet method End: ");
		return updatedResponse;
	}

	@Override
	public String getHTTPMethod() {
		return HttpConstants.METHOD_POST;
	}
}
