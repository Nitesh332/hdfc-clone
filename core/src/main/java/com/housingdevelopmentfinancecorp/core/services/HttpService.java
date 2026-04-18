package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import org.apache.http.client.methods.HttpRequestBase;

import java.io.UnsupportedEncodingException;
import java.rmi.ServerException;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

public interface HttpService {
    JsonObject executeAPICall(JsonObject reqBody) throws ServiceException;

    JsonObject executeHTTPCall(String httpMethod, String requestBody, String url, Map<String, String> requestHeaders) throws ServiceException;
    HttpRequestBase getHttpRequest(String httpMethod, String requestBody, String url, Map<String, String> requestHeader) throws ServerException, UnsupportedEncodingException, ServiceException;

    CompletableFuture<JsonObject> executeAPICallAsync(JsonObject reqBody);

    CompletableFuture<JsonObject> executeHTTPCallAsync(String httpMethod, String requestBody, String url,
                                                       Map<String, String> requestHeaders);
}
