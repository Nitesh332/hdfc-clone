package com.housingdevelopmentfinancecorp.core.servlets;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.http.APIResponse;
import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import org.apache.http.HttpStatus;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.servlet.Servlet;
import java.io.*;
import java.util.Objects;
@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "= Miss Call API Endpoint Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_GET,
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + "/hdfchome/missedCall",
        "sling.servlet.extensions=" + "json" })
public class CallBackEndPointServlet extends SlingAllMethodsServlet {
    private static final long serialVersionUID = 1L;
    private static final Logger LOGGER = LoggerFactory.getLogger(CallBackEndPointServlet.class);
    @Reference
    private transient APIHandlerServiceFactory apiHandlerServiceFactory;
    @Reference
    private transient LoggerServiceHelper loggerServiceHelper;
    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        LoggerService loggerService = loggerServiceHelper.createLoggerService(CallBackEndPointServlet.class);
        response.setContentType(Literals.HTTPConstants.APPLICATION_JSON);
        PrintWriter out = response.getWriter();
        try {
            String reqStr = request.getParameter(HdfcHomeLoanConstants.BODY);
            if(Objects.isNull(reqStr)){
                StringBuilder reqData = new StringBuilder();
                try (InputStream inputStream = request.getInputStream();
                     BufferedReader reader = new BufferedReader(new InputStreamReader(inputStream))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        reqData.append(line);
                    }
                    reqStr = reqData.toString();
                } catch (IOException e) {
                    throw new ServiceException("Request can't be null");
                }
            }
            loggerService.info("API Request --> {}"+ reqStr,true);
            if (Objects.isNull(reqStr)) {
                throw new ServiceException("Request can't be null");
            }
            JsonObject requestData = JsonUtility.parseAsJsonObject.apply(reqStr).getAsJsonObject();
            loggerService.debug("Parsed request object--> {}"+requestData,true);
            JsonObject reqObj = JsonUtility.getIfJsonObject.apply(requestData.get(HdfcHomeLoanConstants.REQUEST_JSON)).getAsJsonObject();
            reqObj.addProperty(HdfcHomeLoanConstants.API_NAME,"getACallBack");
            reqObj.addProperty("formName","give a miss call");
            loggerService.debug("Request Json--> {}"+ reqObj,true);
            String apiName = JsonUtility.getIfJsonPrimitive.apply(reqObj.get(HdfcHomeLoanConstants.API_NAME)).getAsString();
            LOGGER.debug("API name--> {}", apiName);
            APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(apiName);
            LOGGER.debug("API handler service object--> {}", apiHandlerService);
            if (Objects.isNull(apiHandlerService)) {
                LOGGER.debug("API handler service is null against API name {}", apiName);
                throw new ServiceException("Invalid API Name");
            }
            boolean validateRequest = apiHandlerService.validateRequest(reqObj);
            LOGGER.debug("Request validation flag against API name {}--> {}", apiName, validateRequest);
            if (validateRequest) {
                String responseStr = apiHandlerService.executeCall(reqObj);
                LOGGER.info(LogMessageFormat.apiAEMResponse(responseStr));
                out.println(responseStr);
            } else {
                throw new ServiceException("API validation failed");
            }
        } catch (RuntimeException | ServiceException e) {
            LOGGER.error(HdfcUtility.writeException(e));
            String responseJson;
            if (e instanceof ServiceException) {
                responseJson = String.valueOf(APIResponse.Builder.builder().setStatusFailure()
                        .setStatusCode(((ServiceException) e).getStatusCode()).setErrorMessage(Objects.toString(e.getMessage(),"")).build());
            } else {
                responseJson = String.valueOf(APIResponse.Builder.builder().setStatusFailure()
                        .setStatusCode(HttpStatus.SC_INTERNAL_SERVER_ERROR).setErrorMessage("INTERNAL_SERVER_ERROR")
                        .build());
            }
            LOGGER.debug("Exception --> {}", e.getMessage());
            out.println(responseJson);
        }
    }
}

