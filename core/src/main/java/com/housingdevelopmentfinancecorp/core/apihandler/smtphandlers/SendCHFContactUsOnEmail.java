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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendCHFContactUsModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.services.EmailFormHelperConfigService;
import com.housingdevelopmentfinancecorp.core.services.GenerateSequenceNoService;
import com.housingdevelopmentfinancecorp.core.services.HDFCCommonService;
import com.housingdevelopmentfinancecorp.core.services.HdfcEmailService;
import com.housingdevelopmentfinancecorp.core.services.SmtpService;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.CHF_CONTACT_US })
public class SendCHFContactUsOnEmail implements APIHandlerService {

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
	@Reference
	LoggerServiceHelper loggerServiceHelper;

	private final Logger log = LoggerFactory.getLogger(this.getClass());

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
		String companyName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.COMPANY_NAME))
				.getAsString();
		CheckPropertyUtils.validateField( "Company Name", companyName,ValidationUtils::isValidAlphanumeric);

		String address = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.ADDRESS))
				.getAsString();
			CheckPropertyUtils.validateField( "Invalid Email Id", address,ValidationUtils::isValidAlphanumeric);
		String desireDateFrom = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.DESIRE_DATE_FROM)).getAsString();
		if (desireDateFrom.isEmpty()) {
			throw new ValidationException("Desire Date From Can't be empty");
		}
		String desireDateTo = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.DESIRE_DATE_TO)).getAsString();
		if (desireDateTo.isEmpty()) {
			throw new ValidationException("Desire Date To Can't be empty");
		}

		String coordinatorName = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_NAME)).getAsString();
			CheckPropertyUtils.validateField( "Invalid Coordinator Name Can't be empty",coordinatorName,ValidationUtils::isValidName);
		String coordinatorDepartment = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_DEPARTMENT)).getAsString();
		CheckPropertyUtils.validateField("Invalid Coordinator Department", coordinatorDepartment,ValidationUtils::isValidAlphanumeric);
		String coordinatorsDesignation = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_DESIGNATION)).getAsString();
		if (coordinatorsDesignation.isEmpty() || !ValidationUtils.isValidAlphanumeric(coordinatorsDesignation)) {
			throw new ValidationException("Invalid Coordinator Designation", -1);
		}
		String coordinatorEmailid = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_EMAIL_ID)).getAsString();
		if (coordinatorEmailid.isEmpty() || !ValidationUtils.isValidEmail(coordinatorEmailid)) {
			throw new ValidationException("Invalid Coordinator Email ID", -1);
		}

		String coordinatorMobileNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_MOBILE_NUMBER)).getAsString();
		if (coordinatorMobileNumber.isEmpty() || !ValidationUtils.isValidMobile(coordinatorMobileNumber)) {
			throw new ValidationException("Invalid Coordinator Mobile Number", -1);
		}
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
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.CHF);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.COMPANY_NAME))
				.getAsString();
		String address = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.ADDRESS))
				.getAsString();
		String programmeType = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.PROGRAMME_TYPE)).getAsString();
		String approxProgrammeDays = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.APPROX_PROGRAMME_DAYS)).getAsString();
		String approxNumberOfParticipants = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.APPROX_NUMBER_OF_PARTICIPANTS)).getAsString();
		String typesOfRoomsRequired = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.TYPES_OF_ROOMS_REQUIRED)).getAsString();
		String approxNumberOfRoomsRequired = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.APPROX_NUMBER_OF_ROOMS_REQUIRED)).getAsString();
		String desireDateFrom = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.DESIRE_DATE_FROM)).getAsString();
		String desireDateTo = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.DESIRE_DATE_TO)).getAsString();
		String programmeTitleProgrammePurpose = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.PROGRAMME_LITTLE_PROGRAMME_PURPOSE)).getAsString();
		String coordinatorName = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_NAME)).getAsString();
		String coordinatorDepartment = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_DEPARTMENT)).getAsString();
		String coordinatorsDesignation = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_DESIGNATION)).getAsString();
		String coordinatorEmailid = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_EMAIL_ID)).getAsString();
		String coordinatorLandlineNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_LAND_LINE_NUMBER)).getAsString();
		String coordinatorMobileNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.COORDINATOR_MOBILE_NUMBER)).getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();

		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(DBConstants.Columns.FORM_URL, formUrl);
		dataJson.addProperty(DBConstants.Columns.COMPANY_NAME, name);
		dataJson.addProperty(DBConstants.Columns.PROGRAMME_TYPE, programmeType);
		dataJson.addProperty(DBConstants.Columns.ADDRESS, address);
		dataJson.addProperty(DBConstants.Columns.DESIRE_DATE_FROM, desireDateFrom);
		dataJson.addProperty(DBConstants.Columns.DESIRE_DATE_TO, desireDateTo);
		dataJson.addProperty(DBConstants.Columns.PROGRAMME_TITLE, programmeTitleProgrammePurpose);
		dataJson.addProperty(DBConstants.Columns.APPROX_PROGRAMME_DAYS, approxProgrammeDays);
		dataJson.addProperty(DBConstants.Columns.NO_OF_PARTICIPANTS, approxNumberOfParticipants);
		dataJson.addProperty(DBConstants.Columns.TYPE_OF_ROOMS, typesOfRoomsRequired);
		dataJson.addProperty(DBConstants.Columns.NO_OF_ROOMS, approxNumberOfRoomsRequired);
		dataJson.addProperty(DBConstants.Columns.COORDINATOR_NAME, coordinatorName);
		dataJson.addProperty(DBConstants.Columns.COORDINATOR_DEPARTMENT, coordinatorDepartment);
		dataJson.addProperty(DBConstants.Columns.COORDINATOR_DESIGNATION, coordinatorsDesignation);
		dataJson.addProperty(DBConstants.Columns.COORDINATOR_EMAIL_ID, coordinatorEmailid);
		dataJson.addProperty(DBConstants.Columns.COORDINATOR_LANDLINE_NO, coordinatorLandlineNumber);
		dataJson.addProperty(DBConstants.Columns.COORDINATOR_MOBILE_NO, coordinatorMobileNumber);
		dataJson.addProperty(DBConstants.Columns.REF_ID, sequenceNo);

		dataJson.addProperty(DBConstants.Columns.SOURCE, source);
		dataJson.addProperty(DBConstants.Columns.SUB_SOURCE, subSource);
		dataJson.addProperty(DBConstants.Columns.TERM_SOURCE, termSource);

		String templateString = null;
		if (programmeType.equalsIgnoreCase(Literals.SmtpConstants.RESIDENTIAL)) {
			if (consentContent.equalsIgnoreCase("Y")) {
				String declaration = emailFormHelperConfigService.getHdfcConfig()
						.get("sendEmailCHFContactUsHDFCDeclarations");
				requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
				dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, declaration);
			} else {
				dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, "N/A");
			}
			try {
				templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.CHF_CONTACT_US);
				loggerService.debug("CHF contact Us Residential Email Template String --> {}"+templateString,true);
			} catch (LoginException | RepositoryException e) {
				log.error(HdfcUtility.writeException(e));
			}
		} else {
			if (consentContent.equalsIgnoreCase("Y")) {
				String nrDeclaration = emailFormHelperConfigService.getHdfcConfig()
						.get("sendEmailCHFContactUsHDFCNRIDeclarations");
				requestJson.addProperty("nrDeclaration", nrDeclaration);
				dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, nrDeclaration);
			} else {
				dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, "N/A");
			}
			try {
				templateString = smtpService.getFinalMessage(dataJson, "NonResidential");
				loggerService.debug("CHF contact Us NonResidential Email Template String --> {}"+templateString,true);

			} catch (LoginException | RepositoryException e) {
				log.error(HdfcUtility.writeException(e));
			}
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailCHFContactUsHDFCtoEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailCHFContactUsHDFCSubject"), templateString,
				"", "", "", emailFormHelperConfigService.getHdfcConfig().get("sendEmailCHFContactUsHDFCCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailCHFContactUsHDFCBCCEmailIDs"));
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
			SendCHFContactUsModel sendCHFContactUsModel = mapper.readValue(dataJson.toString(),
					SendCHFContactUsModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendCHFContactUsModel);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();

			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.CHF_CONTACT_US)
					.setOperationType(DBConstants.OperationType.INSERT).build();

			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_CHF_CONTACT_US_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_CHF_CONTACT_US_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_CHF_CONTACT_US_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			log.error(HdfcUtility.writeException(e));
			throw new ServiceException("Send CHF Contact Us API failed", -1);
		}

		return msg.toString();
	}
}
