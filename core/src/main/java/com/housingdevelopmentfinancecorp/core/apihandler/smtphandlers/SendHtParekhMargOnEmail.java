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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendHtParekhMargModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.HT_PAREKH_MARG })
public class SendHtParekhMargOnEmail implements APIHandlerService {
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
		if (name.isEmpty() || !ValidationUtils.isValidName(name)) {
			throw new ValidationException("Invalid Name");
		}
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		if (email.isEmpty() || !ValidationUtils.isValidEmail(email)) {
			throw new ValidationException("Invalid Email");
		}
		String mobileNumber = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		if (mobileNumber.isEmpty() || !ValidationUtils.isValidMobile(mobileNumber)) {
			throw new ValidationException("Invalid Mobile No");
		}
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		if (pincode.isEmpty() || !ValidationUtils.isValidPincode(pincode)) {
			throw new ValidationException("Invalid Pincode");
		}
		String memberShipNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MEMBER_SHIP_NUMBER)).getAsString();
		if (memberShipNumber.isEmpty()) {
			throw new ValidationException("Member Ship Number Can't be empty");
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
		JsonObject dataJson = new JsonObject();
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.HT_PAREKH);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}

		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		String mobileNumber = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String memberShipNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MEMBER_SHIP_NUMBER)).getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(DBConstants.Columns.FORM_URL, formUrl);
		dataJson.addProperty(DBConstants.Columns.NAME, name);
		dataJson.addProperty(DBConstants.Columns.EMAIL_ID, email);
		dataJson.addProperty(DBConstants.Columns.MOBILE_NO, mobileNumber);
		dataJson.addProperty(DBConstants.Columns.PINCODE, pincode);
		dataJson.addProperty(DBConstants.Columns.MEMBER_SHIP_NUMBER, memberShipNumber);
		dataJson.addProperty(DBConstants.Columns.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);
		loggerService.debug("HT Pearekh Marg Email  API Request Object -->{}"+ dataJson,true);
		JsonObject jsonObject1 = new JsonObject();
		jsonObject1.addProperty(Literals.SmtpConstants.NAME, name);

		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.HT_PAREKH_MARG);
			loggerService.debug("HT Pearekh Marg Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargtoEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargSubject"), templateString, "",
				"", "", emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargBCCEmailIDs"));
		String templateStringForHTParekh = null;
		try {
			templateStringForHTParekh = smtpService.getFinalMessage(dataJson, "");
			loggerService.debug("HT ParekhMarg Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus1 = hdfcEmailService.sendEmail(email,
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargToUserSubject"),
				templateStringForHTParekh, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargToUserCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHTParekhMargToUserBCCEmailIDs"));
		log.info("status :{}", mailStatus);
		log.info("status :{}", mailStatus1);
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
			loggerService.debug("HT Pearekh Marg Email  API Request Object -->{}"+ dataJson,true);
			SendHtParekhMargModel sendHtParekhMargOnEmail = mapper.readValue(dataJson.toString(),
					SendHtParekhMargModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendHtParekhMargOnEmail);
			LOGGER.debug("HT Pearekh Marg API SendRecurring PlansOnEmail -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug("HT Pearekh Marg API Request Object -->{}", dataJsonObj);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.HT_PAREKH_MARG)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("HT Pearekh Marg API DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("HT Pearekh Marg API DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get("operationStatus"))
					.getAsString();
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_HT_PAREKH_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_HT_PAREKH_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_HT_PAREKH_API_FAILED, -1);
			}

		} catch (JsonProcessingException e) {
			throw new ServiceException("Send HT Parekh API failed", -1);
		}
		return msg.toString();
	}
}
