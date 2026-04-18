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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendrecurringPlansModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.RECURRING_PLANS })
public class SendrecurringPlansOnEmail implements APIHandlerService {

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
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		CheckPropertyUtils.validateField("Email",email,ValidationUtils::isValidEmail);
		String phoneNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PHONE_NO))
				.getAsString();
		CheckPropertyUtils.validateField("Phone Number", phoneNo,ValidationUtils::isValidMobile);
		String nearestOffice = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.NEAREST_OFFICE)).getAsString();
		CheckPropertyUtils.validateField("Nearest Office", nearestOffice,ValidationUtils::isValidAlphanumeric);
		String mailingAddress = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MAILING_ADDRESS)).getAsString();
		CheckPropertyUtils.checkFieldEmpty(mailingAddress,"Mailing Office Can't be empty");
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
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
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendrecurringPlansOnEmail.class);
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.RECURRING_PLANS);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		String phoneNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PHONE_NO))
				.getAsString();
		String nearestOffice = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.NEAREST_OFFICE)).getAsString();
		String mailingAddress = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MAILING_ADDRESS)).getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(Literals.SmtpModel.FORM_URL, formUrl);
		dataJson.addProperty(Literals.SmtpModel.NAME, name);
		dataJson.addProperty(Literals.SmtpModel.EMAIL_ID, email);
		dataJson.addProperty(Literals.SmtpModel.MAILING_ADDRESS, mailingAddress);
		dataJson.addProperty(Literals.SmtpModel.NEAREST_OFFICE, nearestOffice);
		dataJson.addProperty(Literals.SmtpModel.MOBILE_NO, phoneNo);
		dataJson.addProperty(Literals.SmtpModel.PINCODE, pincode);
		dataJson.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);
		loggerService.debug("Recurring plans  API Request Object -->{}"+ dataJson,true);
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig()
					.get("depositsRecurringDepositsPlanResidentsDeclarations");
			requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, declaration);
		} else {
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, "N/A");
		}
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.RECURRING_PLANS);
			loggerService.debug("RecurringDepositsPlan Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("depositsRecurringDepositsPlanResidentsToEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("depositsRecurringDepositsPlanResidentsSubject"),
				templateString, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("depositsRecurringDepositsPlanResidentsCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("depositsRecurringDepositsPlanResidentsBCCEmailIDs"));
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
			loggerService.debug("Recurring plans  API Request Object -->{}"+ dataJson,true);
			SendrecurringPlansModel sendrecurringPlansOnEmail = mapper.readValue(dataJson.toString(),
					SendrecurringPlansModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendrecurringPlansOnEmail);
			LOGGER.debug("Recurring plans  API SendRecurring PlansOnEmail -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug("Recurring plans  API Request dataJson -->{}", dbJsonStr);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.RECURRING_PLANS)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("Recurring plans DB request  API Request Data -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("Recurring plans DB request  API Request Data -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get("operationStatus"))
					.getAsString();
			LOGGER.debug("Recurring plans DB operationStatus -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_RECURRING_PLANS_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_RECURRING_PLANS_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_RECURRING_PLANS_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			throw new ServiceException("Send Recurring Plans API failed", -1);
		}
		return msg.toString();
	}
}
