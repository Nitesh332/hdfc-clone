package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.rmi.ServerException;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import com.housingdevelopmentfinancecorp.core.apihandler.SendOTPHandler;
import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import org.apache.http.Header;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.client.methods.HttpRequestBase;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.apache.sling.api.servlets.HttpConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.http.APIResponse;
import com.housingdevelopmentfinancecorp.core.services.HttpService;

@Component(service = HttpService.class, immediate = true)
public class HTTPAPIServiceImpl implements HttpService {
	private final Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	APIHandlerServiceFactory apiHandlerServiceFactory;
	@Reference
	LoggerServiceHelper loggerServiceHelper;


	@Override
	public JsonObject executeAPICall(JsonObject reqBody) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendOTPHandler.class);
		try {
			String apiName = reqBody.has(HdfcHomeLoanConstants.API_NAME)
					? reqBody.get(HdfcHomeLoanConstants.API_NAME).getAsString()
					: HdfcHomeLoanConstants.EMPTY_STRING;
			log.debug("Execute API invoked for API name {}", apiName);
			if (apiName.isEmpty()) {
				throw new ServiceException("Invalid API name", 0);
			}
			APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(apiName);
			log.debug("Execute API invoked for API service provider {}", apiHandlerService);

			String httpMethod = apiHandlerService.getHttpMethod();
			log.debug(LogMessageFormat.apiHttpMethod(httpMethod));
			String requestBody = apiHandlerService.createAPIRequest(reqBody);
			loggerService.debug(LogMessageFormat.apiHttpRequest(requestBody),true);
			Map<String, String> requestHeaders = apiHandlerService.getAPIHeader();
			loggerService.debug(LogMessageFormat.apiHttpHeaders(requestHeaders),true);
			String apiUrl = apiHandlerService.getAPIURL(reqBody);
			loggerService.debug(LogMessageFormat.apiHttpURL(apiUrl),true);
			log.info("Start HTTP Call API Name : {}  Time : {}", apiName, Calendar.getInstance().getTime());
			JsonObject respObj = executeHTTPCall(httpMethod, requestBody, apiUrl, requestHeaders);
			log.info("End HTTP Call API Name : {}  Time : {}", apiName, Calendar.getInstance().getTime());
			loggerService.debug("Response Body against API name {}--> {}"+ apiName+ respObj,true);
			String respStr = respObj.get(HdfcHomeLoanConstants.RESPONSE).getAsString();
			int statusCode = respObj.get(HdfcHomeLoanConstants.STATUS_CODE).getAsInt();
			if (Arrays.asList(new Integer[] { 200, 201 }).contains(statusCode)) {
				String updatedResp = apiHandlerService.handleAPIResponse(reqBody, respStr);
				loggerService.info(LogMessageFormat.apiHttpResponse(updatedResp),true);
				JsonObject respJson = JsonUtility.parseAsJsonObject.apply(updatedResp).getAsJsonObject();
				return APIResponse.Builder.builder().setStatusSuccess().setStatusCode(200).setResponse(respJson)
						.build();
			} else {
				log.debug("Response String --> {} : Status Code --> {}",respStr,statusCode);
				throw new ServiceException(respStr, statusCode);
			}
		} catch (IOException e) {
			log.error(HdfcUtility.writeException(e));
			throw new ServiceException(e.getMessage(), 0);
		}
	}

	@Override
	public JsonObject executeHTTPCall(String httpMethod, String requestBody, String url,
			Map<String, String> requestHeaders) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendOTPHandler.class);
		try {
			HttpRequestBase httpRequestBase = getHttpRequest(httpMethod, requestBody, url, requestHeaders);
			JsonObject jsonObject = new JsonObject();
			try (CloseableHttpClient httpClient = HttpClients.createDefault();
					CloseableHttpResponse response = httpClient.execute(httpRequestBase)) {
				int statusCode = response.getStatusLine().getStatusCode();
				String result = EntityUtils.toString(response.getEntity());
				Header[] respHeaders = response.getAllHeaders();

				/** Read HTTP Response Headers and add in JsonObject **/
				JsonObject responseHeaderJson = new JsonObject();
				Header[] responseHeaders = response.getAllHeaders();
				for (Header header : responseHeaders) {
					responseHeaderJson.addProperty(header.getName(), header.getValue());
				}
				loggerService.info(LogMessageFormat.httpRequest(httpMethod, url, requestBody, result,
						String.valueOf(statusCode), requestHeaders.toString(), Arrays.toString(respHeaders)),true);

				/** Generate Response with status code and response string **/
				jsonObject.addProperty(HdfcHomeLoanConstants.STATUS_CODE, statusCode);
				jsonObject.addProperty(HdfcHomeLoanConstants.RESPONSE, result);
			}
			return jsonObject;
		} catch (IOException e) {
			log.error(HdfcUtility.writeException(e));
			throw new ServiceException(e.getMessage(), 0);
		}

	}

	@Override
	public HttpRequestBase getHttpRequest(String httpMethod, String requestBody, String url,
			Map<String, String> requestHeader) throws ServerException, UnsupportedEncodingException, ServiceException {
		HttpRequestBase httpRequestBase;
		if (httpMethod.equalsIgnoreCase(HttpConstants.METHOD_POST)) {
			httpRequestBase = getHttpPost(url, requestBody, requestHeader);
		} else if (httpMethod.equalsIgnoreCase(HttpConstants.METHOD_GET)) {
			httpRequestBase = getHttpGet(url, requestHeader);
		} else {
			throw new ServiceException("Invalid Http Method");
		}
		return httpRequestBase;
	}

	public HttpRequestBase getHttpPost(String url, String requestBody, Map<String, String> requestHeader)
			throws UnsupportedEncodingException {
		HttpPost httpPost = new HttpPost(url);
		requestHeader.entrySet().forEach(entry -> httpPost.setHeader(entry.getKey(), entry.getValue()));
		StringEntity stringEntity = new StringEntity(requestBody);
		httpPost.setEntity(stringEntity);
		return httpPost;
	}

	public HttpRequestBase getHttpGet(String url, Map<String, String> requestHeader) {
		HttpGet httpGet = new HttpGet(url);
		requestHeader.entrySet().forEach(entry -> httpGet.setHeader(entry.getKey(), entry.getValue()));
		return httpGet;
	}
	@Override
	public CompletableFuture<JsonObject> executeAPICallAsync(JsonObject reqBody) {
		return CompletableFuture.supplyAsync(() -> {
			try {
				return executeAPICall(reqBody);
			} catch (ServiceException e) {
				log.error(HdfcUtility.writeException(e));
				throw new RuntimeException(e);
			}
		});
	}

	@Override
	public CompletableFuture<JsonObject> executeHTTPCallAsync(String httpMethod, String requestBody, String url,
															  Map<String, String> requestHeaders) {
		return CompletableFuture.supplyAsync(() -> {
			try {
				return executeHTTPCall(httpMethod, requestBody, url, requestHeaders);
			} catch (ServiceException e) {
				log.error(HdfcUtility.writeException(e));
				throw new RuntimeException(e);
			}
		});
	}
}
