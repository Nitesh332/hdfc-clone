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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendTrustApplicationModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.TRUST_APPLICATION })
public class SendTrustApplicationOnEmail implements APIHandlerService {
	@Reference
	private SmtpService smtpService;

	@Reference
	private HdfcEmailService hdfcEmailService;

	@Reference
	private HDFCCommonService hdfcCommonService;
	@Reference
	private GenerateSequenceNoService generateSequenceNoService;

	@Reference
	private EmailFormHelperConfigService emailFormHelperConfigService;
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
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		CheckPropertyUtils.validateField( "Name", name,ValidationUtils::isValidName);
		String mailingAddress = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MAILING_ADDRESS)).getAsString();
		CheckPropertyUtils.validateField("Mailing Address", mailingAddress,ValidationUtils::isValidAlphanumeric);
		String phoneNumber = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PHONE_NO))
				.getAsString();
		CheckPropertyUtils.validateField("Phone Number", phoneNumber,ValidationUtils::isValidMobile);
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		CheckPropertyUtils.validateField("Pincode", pincode,ValidationUtils::isValidPincode);
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		CheckPropertyUtils.validateField( "Email Id", email,ValidationUtils::isValidEmail);
		String nearestOffice = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.NEAREST_OFFICE)).getAsString();
		CheckPropertyUtils.validateField("Nearest Office", nearestOffice,ValidationUtils::isValidAlphanumeric);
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
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendTrustApplicationOnEmail.class);
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.TRUST_APPLICATION);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String mailingAddress = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MAILING_ADDRESS)).getAsString();
		String phoneNumber = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PHONE_NO))
				.getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		String nearestOffice = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.NEAREST_OFFICE)).getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		JsonObject jsonObject = new JsonObject();

		jsonObject.addProperty(Literals.SmtpModel.FORM_URL, formUrl);
		jsonObject.addProperty(Literals.SmtpModel.NAME, name);
		jsonObject.addProperty(Literals.SmtpModel.EMAIL_ID, email);
		jsonObject.addProperty(Literals.SmtpModel.MAILING_ADDRESS, mailingAddress);
		jsonObject.addProperty(Literals.SmtpModel.NEAREST_OFFICE, nearestOffice);
		jsonObject.addProperty(Literals.SmtpModel.MOBILE_NO, phoneNumber);
		jsonObject.addProperty(Literals.SmtpModel.PINCODE, pincode);
		jsonObject.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
		jsonObject.addProperty(Literals.SmtpModel.SOURCE, source);
		jsonObject.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		jsonObject.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);
		loggerService.debug("TrustApplicationFrom  API Request Object -->{}"+ jsonObject,true);
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig()
					.get("depoitesTrustApplicationFromDeclarations");
			requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			jsonObject.addProperty(Literals.SmtpModel.CONSENT_CONTENT, declaration);
		} else {
			jsonObject.addProperty(Literals.SmtpModel.CONSENT_CONTENT, "N/A");
		}

		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(jsonObject, Literals.Handlers.TRUST_APPLICATION);
			loggerService.debug("Trust Application Email Template String --> {} "+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("depoitesTrustApplicationFromToEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("depoitesTrustApplicationFromSubject"), templateString,
				"", "", "", emailFormHelperConfigService.getHdfcConfig().get("depoitesTrustApplicationFromCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("depoitesTrustApplicationFromBCCEmailIDs"));
		log.info("status :{}", mailStatus);

		JsonObject msg;
		if (mailStatus) {
			msg = HdfcUtility.responseObject(true, sequenceNo);
		} else {
			msg = HdfcUtility.responseObject(false, sequenceNo);
		}
		jsonObject.addProperty(Literals.SmtpModel.REQUEST, requestJson.toString());
		jsonObject.addProperty(Literals.SmtpModel.RESPONSE, msg.toString());

		ObjectMapper mapper = new ObjectMapper();
		AnnotationIntrospector sis = mapper.getSerializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector dis = mapper.getDeserializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector is1 = AnnotationIntrospector.pair(sis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = AnnotationIntrospector.pair(dis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);
		try {
			loggerService.debug("TrustApplicationModel  API Request Object -->{}"+ jsonObject,true);
			SendTrustApplicationModel sendTrustApplicationModel = mapper.readValue(jsonObject.toString(),
					SendTrustApplicationModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendTrustApplicationModel);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();

			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.TRUST_APPLICATION)
					.setOperationType(DBConstants.OperationType.INSERT).build();

			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get("operationStatus"))
					.getAsString();
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_TRUST_APPLICATION_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_TRUST_APPLICATION_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_TRUST_APPLICATION_API_FAILED, -1);
			}

		} catch (JsonProcessingException e) {
			throw new ServiceException("Send Trust Application API failed", -1);
		}
		return msg.toString();
	}
}
