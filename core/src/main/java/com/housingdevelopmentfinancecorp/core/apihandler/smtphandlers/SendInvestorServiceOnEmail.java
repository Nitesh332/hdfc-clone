package com.housingdevelopmentfinancecorp.core.apihandler.smtphandlers;

import javax.jcr.RepositoryException;

import com.housingdevelopmentfinancecorp.core.services.*;
import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.sling.api.resource.LoginException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.AnnotationIntrospector;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendInvestorServiceModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.INVESTOR_SERVICE })
public class SendInvestorServiceOnEmail implements APIHandlerService {

	@Reference
	private SmtpService smtpService;

	@Reference
	private HdfcEmailService hdfcEmailService;

	@Reference
	private HDFCCommonService hdfcCommonService;

	@Reference
	private EmailFormHelperConfigService emailFormHelperConfigService;

	@Reference
	private GenerateSequenceNoService generateSequenceNoService;
	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	LoggerServiceHelper loggerServiceHelper;


	@Override
	public boolean validateRequest(JsonObject requestJson) throws ValidationException {
		String apiName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.API_NAME))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(apiName,"API Name Can't be empty");
		String formName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FORM_NAME))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(formName,"Form Name Can't be empty");
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(formUrl,"Form Url Can't be empty");
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		CheckPropertyUtils.validateField("Email Id", email,ValidationUtils::isValidEmail);
		String dpId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.DP_ID)).getAsString();
			CheckPropertyUtils.validateField("DP ID", dpId,ValidationUtils::isValidAlphanumeric);

		String clientId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CLIENT_ID))
				.getAsString();
		CheckPropertyUtils.validateField("Client ID", clientId,ValidationUtils::isValidAlphanumeric);
		String folioNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FOLIO_NO))
				.getAsString();
			CheckPropertyUtils.validateField("Folio No", folioNo,ValidationUtils::isValidAlphanumeric);
		String contactNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CONTACT_NO)).getAsString();
		CheckPropertyUtils.validateField("CONTACT NO ", contactNo,ValidationUtils::isValidMobile);
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE)).getAsString();
		CheckPropertyUtils.validateField("Pincode", pincode,ValidationUtils::isValidPincode);
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		CheckPropertyUtils.validateField( "source", source,ValidationUtils::isValidAlphanumeric);
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		CheckPropertyUtils.validateField( "subSource", subSource,ValidationUtils::isValidAlphanumeric);
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();
		CheckPropertyUtils.validateField(" termSource", termSource,ValidationUtils::isValidAlphanumeric);
		return true;
	}

	@Override
	public String executeCall(JsonObject requestJson) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendInvestorServiceOnEmail.class);
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.INVESTOR_SERVICE);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		String dpId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.DP_ID)).getAsString();
		String clientId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CLIENT_ID))
				.getAsString();
		String folioNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FOLIO_NO))
				.getAsString();
		String contactNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CONTACT_NO))
				.getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String subject = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.SUBJECT))
				.getAsString();
		String content = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CONTENTS))
				.getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(Literals.SmtpModel.FORM_URL, formUrl);
		dataJson.addProperty(Literals.SmtpModel.EMAIL_ID, email);
		dataJson.addProperty(Literals.SmtpModel.DP_ID, dpId);
		dataJson.addProperty(Literals.SmtpModel.CLIENT_ID, clientId);
		dataJson.addProperty(Literals.SmtpModel.FOLIO_NO, folioNo);
		dataJson.addProperty(Literals.SmtpModel.MOBILE_NO, contactNo);
		dataJson.addProperty(Literals.SmtpModel.PINCODE, pincode);
		dataJson.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.SUBJECT, subject);
		dataJson.addProperty(Literals.SmtpModel.CONTENT, content);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);
		loggerService.debug("Investor service Object -->{}"+ dataJson,true);
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig().get("investorServicesDeclarations");
			requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, declaration);
		} else {
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, "N/A");
		}
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.INVESTOR_SERVICE);
			loggerService.debug("Investor Service form  Marg Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("investorServicesToEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("investorServicesSubject"), templateString, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("investorServicesCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("investorServicesBCCEmailIDs"));
		log.info("status :{}", mailStatus);

		JsonObject msg;
		if (mailStatus) {
			msg = HdfcUtility.responseObject(true, sequenceNo);
		} else {
			msg = HdfcUtility.responseObject(false, sequenceNo);
		}
		dataJson.addProperty(Literals.SmtpModel.REQUEST, requestJson.toString());
		dataJson.addProperty(Literals.SmtpModel.RESPONSE, msg.toString());

		ObjectMapper mapper = new ObjectMapper();
		AnnotationIntrospector sis = mapper.getSerializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector dis = mapper.getDeserializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector is1 = AnnotationIntrospector.pair(sis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = AnnotationIntrospector.pair(dis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);
		try {
			loggerService.debug("Investor Service  SMTP Request Object -->{}"+ dataJson,true);
			SendInvestorServiceModel sendInvestorDestOnEmail = mapper.readValue(dataJson.toString(),
					SendInvestorServiceModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendInvestorDestOnEmail);
			LOGGER.debug("Investor Service SMTP SendRecurring PlansOnEmail -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug("Investor Service SMTP Request Object -->{}", dataJsonObj);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.INVESTOR_SERVICE)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("Investor Service SMTP DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("Investor Desk SMTP DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get("operationStatus"))
					.getAsString();
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_INVESTOR_SERVICE_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_INVESTOR_SERVICE_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_INVESTOR_SERVICE_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			throw new ServiceException("Send Investor Service API failed", -1);
		}
		return msg.toString();
	}
}
