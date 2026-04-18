package com.housingdevelopmentfinancecorp.core.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.Objects;

import javax.servlet.Servlet;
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

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.config.EncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import com.housingdevelopmentfinancecorp.core.http.APIResponse;

@Component(service = Servlet.class, property = { Constants.SERVICE_DESCRIPTION + "= API Endpoint Servlet",
		"sling.servlet.methods=" + HttpConstants.METHOD_GET, "sling.servlet.methods=" + HttpConstants.METHOD_POST,
		"sling.servlet.resourceTypes=" + "/hdfchome/apiHandler", "sling.servlet.extensions=" + "json" })
public class APIEnpointServlet extends SlingAllMethodsServlet {

	private static final long serialVersionUID = 1L;

	private static final Logger LOGGER = LoggerFactory.getLogger(APIEnpointServlet.class);

	@Reference
	private transient APIHandlerServiceFactory apiHandlerServiceFactory;

	@Reference
	private transient EncrypDecryptServiceProviderFactory encrypDecryptServiceProviderFactory;

	@Reference
	transient EncryptDecryptConfigService encryptDecryptConfigService;
	@Reference
	transient LoggerServiceHelper loggerServiceHelper;

	@Override
	protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(APIEnpointServlet.class);
		response.setContentType(Literals.HTTPConstants.APPLICATION_JSON);
		PrintWriter out = response.getWriter();
		EncrypDecryptService encrypDecryptService = null;
		boolean enableEncDecrypt = encryptDecryptConfigService.isEnableEncDecrypt();
		LOGGER.debug(Literals.Response.ENCRYPTED_API_RESPONSE, enableEncDecrypt);
		String encDecryptProvider = encryptDecryptConfigService.getEncDecryptProvider();
		LOGGER.debug("EncryptDecrypt provider--> {}", encDecryptProvider);
		try {
			/* Read API request */
			String reqStr = request.getParameter(HdfcHomeLoanConstants.DATA).replace("\\", "");
			LOGGER.info("API Request --> {}", reqStr);
			if (Objects.isNull(reqStr)) {
				throw new ServiceException("Request can't be null");
			}
			/** Decrypt API request if encryption is enabled **/

			if (enableEncDecrypt) {
				encrypDecryptService = encrypDecryptServiceProviderFactory
						.getEncryptDecryptServiceProvider(encDecryptProvider);
				LOGGER.debug("EncryptDecryptService object--> {}", encrypDecryptService);
				if (Objects.isNull(encrypDecryptService)) {
					throw new ServiceException("Invalid encryption provider", -1);
				}
				reqStr = encrypDecryptService.decryptData(reqStr);
				loggerService.debug("Decrypt request -->{}"+ reqStr,true);
			}

			loggerService.debug(LogMessageFormat.apiAEMRequest(reqStr),true);
			JsonObject requestData = JsonUtility.parseAsJsonObject.apply(reqStr).getAsJsonObject();
			loggerService.debug("Parsed request object--> {}"+ requestData,true);
			JsonObject reqObj = JsonUtility.getIfJsonObject.apply(requestData.get(HdfcHomeLoanConstants.REQUEST_JSON))
					.getAsJsonObject();
			loggerService.debug("Request Json--> {}"+ reqObj,true);
			String apiName = JsonUtility.getIfJsonPrimitive.apply(reqObj.get(HdfcHomeLoanConstants.API_NAME))
					.getAsString();
			LOGGER.debug("API name--> {}", apiName);
			APIHandlerService apiHandlerService = apiHandlerServiceFactory.getAPIHandlerServiceProvider(apiName);
			LOGGER.debug("API handler service object--> {}", apiHandlerService);
			if (Objects.isNull(apiHandlerService)) {
				throw new ServiceException("Invalid API Name");
			}

			/** Call API executeCall method if request validation is successful **/
			boolean validateRequest = apiHandlerService.validateRequest(reqObj);
			LOGGER.debug("Request validation flag against API name {}--> {}", apiName, validateRequest);
			if (validateRequest) {
				String responseStr = apiHandlerService.executeCall(reqObj);
				loggerService.debug(LogMessageFormat.apiAEMResponse(responseStr),true);

				/** Encrypt API response if encryption is enabled **/
				if (enableEncDecrypt) {
					responseStr = encrypDecryptService.encryptData(responseStr);
					LOGGER.info(Literals.Response.ENCRYPTED_API_RESPONSE, responseStr);
				}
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
				LOGGER.debug("ServiceException --> {}", e);
				if(enableEncDecrypt && Objects.nonNull(encrypDecryptService)) {
					responseJson = encrypDecryptService.encryptData(responseJson);
					LOGGER.info("Encrypted API Response --> {}", responseJson);
				}
				out.println(responseJson);
			} else {
				responseJson = String.valueOf(APIResponse.Builder.builder().setStatusFailure()
						.setStatusCode(HttpStatus.SC_INTERNAL_SERVER_ERROR).setErrorMessage("INTERNAL_SERVER_ERROR")
						.build());
				LOGGER.debug("Exception --> {}", e);
				if(enableEncDecrypt && Objects.nonNull(encrypDecryptService)) {
					responseJson = encrypDecryptService.encryptData(responseJson);
					LOGGER.info("Encrypted API Response --> {}", responseJson);
				}
				out.println(responseJson);
			}
		}
	}
}
