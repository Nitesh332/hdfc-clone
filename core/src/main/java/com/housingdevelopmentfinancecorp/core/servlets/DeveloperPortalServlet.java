package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.Objects;

import javax.servlet.Servlet;
import javax.servlet.ServletException;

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

import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.config.DeveloperPortalConfigService;
import com.housingdevelopmentfinancecorp.core.config.EncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import com.housingdevelopmentfinancecorp.core.http.APIResponse;
import com.housingdevelopmentfinancecorp.core.services.DeveloperPortalService;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "= Developer Portal Endpoint Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + "/apps/developerportal", "sling.servlet.extensions=" + "json" })
public class DeveloperPortalServlet extends SlingAllMethodsServlet {

    @Reference
    transient EncryptDecryptConfigService encryptDecryptConfigService;

    @Reference
    transient EncrypDecryptServiceProviderFactory encrypDecryptServiceProviderFactory;

    @Reference
    transient DeveloperPortalConfigService developerPortalConfigService;

    @Reference
    transient DeveloperPortalService developerPortalService;
    transient Logger logger = LoggerFactory.getLogger(this.getClass());

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws ServletException, IOException {
        response.setContentType(Literals.HTTPConstants.APPLICATION_JSON);
        PrintWriter out = response.getWriter();
        EncrypDecryptService encrypDecryptService = null;
        boolean enableEncDecrypt = developerPortalConfigService.isEnableEncryptDecrypt();
        logger.debug(Literals.Response.ENCRYPTED_API_RESPONSE, enableEncDecrypt);
        String encDecryptProvider = encryptDecryptConfigService.getEncDecryptProvider();
        logger.debug("EncryptDecrypt provider--> {}", encDecryptProvider);
        try {
            String requestString = request.getParameter(HdfcHomeLoanConstants.DATA).replace("\\", "");
            logger.info("API Request --> {}", requestString);
            if (Objects.isNull(requestString)) {
                throw new ServiceException("Request can't be null");
            }

            if (enableEncDecrypt) {
                encrypDecryptService = encrypDecryptServiceProviderFactory
                        .getEncryptDecryptServiceProvider(encDecryptProvider);
                logger.debug("EncryptDecryptService object--> {}", encrypDecryptService);
                if (Objects.isNull(encrypDecryptService)) {
                    throw new ServiceException("Invalid encryption provider", -1);
                }
                requestString = encrypDecryptService.decryptData(requestString);
                logger.debug("Decrypt request -->{}",requestString);
            }
            String responseStr = developerPortalService.executeAPICall(requestString);
            logger.debug(LogMessageFormat.apiAEMResponse(responseStr));

            if (enableEncDecrypt) {
                responseStr = encrypDecryptService.encryptData(responseStr);
                logger.info(Literals.Response.ENCRYPTED_API_RESPONSE, responseStr);
            }
            out.println(responseStr);

        } catch (RuntimeException | ServiceException  e) {
            logger.error(HdfcUtility.writeException(e));
            String responseJson;
            if (e instanceof ServiceException) {
                responseJson = String.valueOf(APIResponse.Builder.builder().setStatusFailure()
                        .setStatusCode(((ServiceException) e).getStatusCode()).setErrorMessage(Objects.toString(e.getMessage(),"")).build());
                logger.debug("ServiceException --> {}", e.getMessage());
            } else {
                responseJson = String.valueOf(APIResponse.Builder.builder().setStatusFailure()
                        .setStatusCode(HttpStatus.SC_INTERNAL_SERVER_ERROR).setErrorMessage("INTERNAL_SERVER_ERROR")
                        .build());
                logger.debug("Exception --> {}", e.getMessage());
            }
            if(enableEncDecrypt && Objects.nonNull(encrypDecryptService)) {
                responseJson = encrypDecryptService.encryptData(responseJson);
                logger.info("Encrypted API Response --> {}", responseJson);
            }
            out.println(responseJson);
        }
    }
}