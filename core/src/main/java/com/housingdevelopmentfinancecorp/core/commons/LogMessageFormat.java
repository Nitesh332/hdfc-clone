package com.housingdevelopmentfinancecorp.core.commons;

import java.util.Map;

public class LogMessageFormat {

    public static String exception(String message) {
        return "**EXCEPTION** ->" + message;
    }
    public static String apiHttpURL(String url) {
        return "**APIHTTPURL** -> URL: " + url;
    }

    public static String apiHttpMethod(String method) {
        return "**APIHTTPMETHOD** -> method: " + method;
    }

    public static String apiHttpHeaders(Map<String, String> headersMap) {
        return "**APIHTTPHEADERS** -> HEADERS: " + headersMap;
    }
    public static String apiHttpRequest(String requestBody) {
        return "**APIHTTPREQ** -> BODY: {} " + requestBody;
    }
    public static String apiHttpResponse(String message) {
        return "**APIAEMRES** -> RESPONSE: " + message;
    }

    public static String apiAEMRequest(String requestBody) {
        return "**APIHTTPREQ** -> BODY: " + requestBody;
    }
    public static String apiAEMResponse(String message) {
        return "**APIAEMRES** -> RESPONSE: " + message;
    }


    public static String httpRequest(String httpMethod, String apiURL,String requestBody, String response, String statuscode, String reqHeaders, String respHeaders) {
        return "**HTTP_REQUEST** -> HTTPMETHOD: " + httpMethod + " | URL: " + apiURL + " | REQUEST: " + requestBody + " | RESPONSE: " + response + " | HTTP_STATUS_CODE: " + statuscode  + " | REQUEST_HEADERS: " + reqHeaders  + " | RESPONSE_HEADERS: " + respHeaders;
    }
    private LogMessageFormat() {
        throw new IllegalStateException("Utility class");
    }
}
