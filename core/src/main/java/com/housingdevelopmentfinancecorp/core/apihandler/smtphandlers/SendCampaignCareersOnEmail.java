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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendCampaignCareersModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.CAMPAIGN_CAREERS })
public class SendCampaignCareersOnEmail implements APIHandlerService {

	@Reference
	private SmtpService smtpService;

	@Reference
	private HdfcEmailService hdfcEmailService;

	@Reference
	private HDFCCommonService hdfcCommonService;
	@Reference
	private OperationsOnAmazonS3Service operationsOnAmazonS3Service;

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
		CheckPropertyUtils.validateField("Name",name,ValidationUtils::isValidName);
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		CheckPropertyUtils.validateField("Pincode", pincode,ValidationUtils::isValidPincode);
		String currentLocation = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CURRENT_LOCATION)).getAsString();
		CheckPropertyUtils.validateField(" Current Location", currentLocation,ValidationUtils::isValidAlphanumeric);
		String preferredLocation = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.PREFERRED_LOCATION)).getAsString();
			CheckPropertyUtils.validateField("Preferred Location",preferredLocation,ValidationUtils::isValidAlphanumeric);
		String age = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.AGE)).getAsString();
			CheckPropertyUtils.validateField("Age", age,ValidationUtils::isValidNumber);
		String experience = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EXPERIENCE))
				.getAsString();
		CheckPropertyUtils.validateField(" Experience",experience, ValidationUtils::isValidNumber);
		String currentRole = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CURRENT_ROLE))
				.getAsString();
			CheckPropertyUtils.validateField("Current Role", currentRole,ValidationUtils::isValidAlphanumeric);
		String fileName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FILE_NAME))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(fileName,"File Name Can't be empty");
		String fileType = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FILE_TYPE))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(fileType,"File Type Can't be empty");

		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		if (source.isEmpty() || !ValidationUtils.isValidAlphanumeric(source)) {
			throw new ValidationException("Invalid source", -1);
		}

		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		if (subSource.isEmpty() || !ValidationUtils.isValidAlphanumeric(subSource)) {
			throw new ValidationException("Invalid subSource", -1);
		}

		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();
		if (termSource.isEmpty() || !ValidationUtils.isValidAlphanumeric(termSource)) {
			throw new ValidationException("Invalid termSource", -1);
		}
		return true;
	}

	@Override
	public String executeCall(JsonObject requestJson) throws ServiceException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendCampaignCareersOnEmail.class);
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.CAMPAIGN_CAREERS);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}

		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String currentLocation = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CURRENT_LOCATION)).getAsString();
		String preferredLocation = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.PREFERRED_LOCATION)).getAsString();
		String age = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.AGE)).getAsString();
		String experience = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EXPERIENCE))
				.getAsString();
		String currentRole = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CURRENT_ROLE))
				.getAsString();
		String emailAttachment = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ATTACHMENT)).getAsString();
		String fileName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FILE_NAME))
				.getAsString();
		String fileType = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FILE_TYPE))
				.getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(DBConstants.Columns.FORM_URL, formUrl);
		dataJson.addProperty(DBConstants.Columns.NAME, name);
		dataJson.addProperty(DBConstants.Columns.CURRENT_LOCATION, currentLocation);
		dataJson.addProperty(DBConstants.Columns.PREFERRED_LOCATION, preferredLocation);
		dataJson.addProperty(DBConstants.Columns.AGE, age);
		dataJson.addProperty(DBConstants.Columns.EXPERIENCE, experience);
		dataJson.addProperty(DBConstants.Columns.PINCODE, pincode);
		dataJson.addProperty(DBConstants.Columns.CURRENT_ROLE, currentRole);
		dataJson.addProperty(DBConstants.Columns.FILE_NAME, fileName);
		dataJson.addProperty(DBConstants.Columns.EMAIL_ATTACHMENT, emailAttachment);
		dataJson.addProperty(DBConstants.Columns.REF_ID, sequenceNo);

		dataJson.addProperty(DBConstants.Columns.SOURCE, source);
		dataJson.addProperty(DBConstants.Columns.SUB_SOURCE, subSource);
		dataJson.addProperty(DBConstants.Columns.TERM_SOURCE, termSource);
		dataJson.addProperty(DBConstants.Columns.FILE_TYPE, fileType);
		loggerService.debug("Campaign Careers Email  API Request Object -->{}"+ dataJson,true);
		String declaration = emailFormHelperConfigService.getHdfcConfig()
				.get(Literals.SmtpConstants.SEND_EMAIL_CAREERSAT_HDFC_DECLARATION);
		requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.CAMPAIGN_CAREERS);
			loggerService.debug("Campaign Careers Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}

		JsonObject s3Object = operationsOnAmazonS3Service.storePdfInS3Bucket(fileName, emailAttachment, fileType,
				Integer.parseInt(sequenceNo));
		dataJson.addProperty(DBConstants.Columns.AWS_S3_URL,
				JsonUtility.getIfJsonPrimitive.apply(s3Object.get(Literals.SmtpConstants.PDF_FILE_URL)).getAsString());

		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig()
						.get(Literals.SmtpConstants.SEND_EMAIL_CAREERSAT_HDFC_TO_EMAIL_IDS),
				emailFormHelperConfigService.getHdfcConfig()
						.get(Literals.SmtpConstants.SEND_EMAIL_CAREERSAT_HDFC_SUBJECT),
				templateString, emailAttachment, fileType, fileName,
				emailFormHelperConfigService.getHdfcConfig()
						.get(Literals.SmtpConstants.SEND_EMAIL_CAREERSAT_HDFC_CC_EMAIL_IDS),
				emailFormHelperConfigService.getHdfcConfig()
						.get(Literals.SmtpConstants.SEND_EMAIL_CAREERSAT_HDFC_BCC_EMAIL_IDS));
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
		AnnotationIntrospector is1 = AnnotationIntrospector.pair(sis, new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = AnnotationIntrospector.pair(dis, new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);
		try {
			loggerService.debug("Campaign Careers Email  API Request Object -->{}"+ dataJson,true);
			SendCampaignCareersModel sendCampaignCareersOnEmail = mapper.readValue(dataJson.toString(),
					SendCampaignCareersModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendCampaignCareersOnEmail);
			LOGGER.debug("Campaign Careers ma API Email -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug("Campaign Careers API Request Object -->{}", dataJsonObj);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.CAMPAIGN_CAREERS)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("AnnualReport API DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("AnnualReport API DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			LOGGER.debug("AnnualReport API DB Operation Status -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_CAMPAIGN_CAREER_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_CAMPAIGN_CAREER_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_CAMPAIGN_CAREER_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			log.error(HdfcUtility.writeException(e));
			throw new ServiceException("Send Campaign Career API failed", -1);
		}

		return msg.toString();
	}
}
