package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;
import org.apache.http.client.methods.HttpRequestBase;
import org.osgi.framework.ServiceException;

import java.io.UnsupportedEncodingException;
import java.rmi.ServerException;
import java.util.Map;

public interface HttpService {

    JsonObject executeHTTPCall(String httpMethod, String requestBody, String url, Map<String, String> requestHeaders) throws ServiceException;
    HttpRequestBase getHttpRequest(String httpMethod, String requestBody, String url, Map<String, String> requestHeader) throws ServerException, UnsupportedEncodingException, ServiceException;

}
