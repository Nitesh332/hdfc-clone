package com.housingdevelopmentfinancecorp.core.servlets;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.config.DBEncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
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
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.util.Objects;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "= API Endpoint Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + "/hdfchome/lambda/api", "sling.servlet.extensions=" + "json" })
public class AWSLambdaAPI extends SlingAllMethodsServlet {
    private transient final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    private transient APIHandlerServiceFactory apiHandlerServiceFactory;
    @Reference
    DBEncryptDecryptConfigService dbEncryptDecryptConfigService;

    @Reference
    EncrypDecryptServiceProviderFactory encrypDecryptServiceProviderFactory;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        response.setContentType(Literals.HTTPConstants.APPLICATION_JSON);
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
            JsonObject requestObject=JsonUtility.parseAsJsonObject.apply(reqStr).getAsJsonObject();
            requestObject.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
            APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(Literals.Handlers.AWS_LAMBDA_API);
            log.debug("Send DownloadPdf DB Request -->{}",requestObject);
            String dbResp = apiHandlerService.executeCall(requestObject);

            response.getWriter().println(dbResp);
        } catch (ServiceException e) {
            throw new RuntimeException(e);
        }
    }
}
