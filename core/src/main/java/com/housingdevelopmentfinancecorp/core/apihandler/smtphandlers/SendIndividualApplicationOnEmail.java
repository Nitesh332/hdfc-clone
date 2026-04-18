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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendIndividualApplicationModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.INDIVIDUAL_APPLICATION })
public class SendIndividualApplicationOnEmail implements APIHandlerService {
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
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		CheckPropertyUtils.validateField( "Name", name,ValidationUtils::isValidName);
		String emailId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		CheckPropertyUtils.validateField( "Email Id", emailId,ValidationUtils::isValidEmail);
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		CheckPropertyUtils.validateField( "Mobile No", mobileNo,ValidationUtils::isValidMobile);

		String nearestOffice = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.NEAREST_OFFICE)).getAsString();
		CheckPropertyUtils.validateField("Nearest Office", nearestOffice,ValidationUtils::isValidAlphanumeric);

		String flatNoBldgName = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.FLAT_NO_BLDG_NAME)).getAsString();
		CheckPropertyUtils.validateField("Flat No BldgName", flatNoBldgName,ValidationUtils::isValidAlphanumeric);
		String roadNoName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.ROAD_NAME))
				.getAsString();
		CheckPropertyUtils.validateField("Road No Name",roadNoName,ValidationUtils::isValidAlphanumeric);
		String cityName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CITY_NAME))
				.getAsString();
		if (cityName.isEmpty() || !ValidationUtils.isValidAlphanumeric(cityName)) {
			CheckPropertyUtils.validateField("City Name", cityName,ValidationUtils::isValidAlphanumeric);
		}
		String autoFilled = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.AUTO_FILLED))
				.getAsString();
		if (autoFilled.isEmpty()) {
			throw new ValidationException("Auto Filled Can't be empty", -1);
		}
		String stateName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.STATE_NAME))
				.getAsString();
		if (stateName.isEmpty() || !ValidationUtils.isValidAlphanumeric(stateName)) {
			throw new ValidationException("Invalid State Name", -1);
		}
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		if (pincode.isEmpty() || !ValidationUtils.isValidPincode(pincode)) {
			throw new ValidationException("Invalid Pin code", -1);
		}
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		if (consentContent.isEmpty()) {
			throw new ValidationException("Consent Content Can't be empty", -1);
		}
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
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendCampaignCareersOnEmail.class);
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.INDIVIDUAL_APPLICATION);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String emailId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		String nearestOffice = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.NEAREST_OFFICE)).getAsString();
		String flatNoBldgName = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.FLAT_NO_BLDG_NAME)).getAsString();
		String roadNoName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.ROAD_NAME))
				.getAsString();
		String cityName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CITY_NAME))
				.getAsString();
		String stateName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.STATE_NAME))
				.getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String autoFilled = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.AUTO_FILLED))
				.getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(DBConstants.Columns.FORM_URL, formUrl);
		dataJson.addProperty(DBConstants.Columns.NAME, name);
		dataJson.addProperty(DBConstants.Columns.EMAIL_ID, emailId);
		dataJson.addProperty(DBConstants.Columns.NEAREST_OFFICE, nearestOffice);
		dataJson.addProperty(DBConstants.Columns.FLAT_DETAILS, flatNoBldgName);
		dataJson.addProperty(DBConstants.Columns.ROAD_NAME, roadNoName);
		dataJson.addProperty(DBConstants.Columns.MOBILE_NO, mobileNo);
		dataJson.addProperty(DBConstants.Columns.PINCODE, pincode);
		dataJson.addProperty(DBConstants.Columns.CITY, cityName);
		dataJson.addProperty(DBConstants.Columns.STATE, stateName);
		dataJson.addProperty(DBConstants.Columns.AUTO_FILLED, autoFilled);
		dataJson.addProperty(DBConstants.Columns.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);
		loggerService.debug("Individual Application  API Request Object -->{}"+ dataJson,true);
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig()
					.get("depoitesIndividualApplicationFromDeclarations");
			requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, declaration);
		} else {
			dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, "N/A");
		}
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.INDIVIDUAL_APPLICATION);
			loggerService.debug("Individual Application form  Marg Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("depoitesIndividualApplicationFromFromToEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("depoitesIndividualApplicationFromFromSubject"),
				templateString, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("depoitesIndividualApplicationFromCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("depoitesIndividualApplicationFromBCCEmailIDs"));
		log.info("status :{}", mailStatus);

		JsonObject msg;
		if (mailStatus) {
			msg = HdfcUtility.responseObject(true, sequenceNo);
		} else {
			msg = HdfcUtility.responseObject(false, sequenceNo);
		}
		dataJson.addProperty(DBConstants.Columns.REQUEST, requestJson.toString());
		dataJson.addProperty(DBConstants.Columns.RESPONSE, msg.toString());

		ObjectMapper mapper = new ObjectMapper();
		AnnotationIntrospector sis = mapper.getSerializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector dis = mapper.getDeserializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector is1 = AnnotationIntrospector.pair(sis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = AnnotationIntrospector.pair(dis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);
		try {
			loggerService.debug("Individual Application  API Request Object -->{}"+ dataJson,true);
			SendIndividualApplicationModel sendIndividualApplicationOnEmail = mapper.readValue(dataJson.toString(),
					SendIndividualApplicationModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendIndividualApplicationOnEmail);
			LOGGER.debug("Individual Application API SendRecurring PlansOnEmail -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug("Individual Application API Request Object -->{}", dataJsonObj);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.INDIVIDUAL_APPLICATION)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("Individual Application API DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("Individual Application API DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get("operationStatus"))
					.getAsString();
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_INDIVIDUAL_APPLICATION_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_INDIVIDUAL_APPLICATION_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_INDIVIDUAL_APPLICATION_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			throw new ServiceException("Send Individual Application API failed", -1);
		}
		return msg.toString();
	}

}
