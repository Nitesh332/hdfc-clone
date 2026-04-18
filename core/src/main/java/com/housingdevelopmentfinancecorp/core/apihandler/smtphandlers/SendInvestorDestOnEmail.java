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
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendInvestorDestModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.INVESTOR_DESK })
public class SendInvestorDestOnEmail implements APIHandlerService {
	@Reference
	private HdfcEmailService hdfcEmailService;

	@Reference
	private HDFCCommonService hdfcCommonService;

	@Reference
	private SmtpService smtpService;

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
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
			CheckPropertyUtils.validateField("Name",name,ValidationUtils::isValidName);
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
			CheckPropertyUtils.validateField("Email",email,ValidationUtils::isValidEmail);

		String contactNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CONTACT_NUMBER)).getAsString();

			CheckPropertyUtils.validateField("Contact Number",contactNumber,ValidationUtils::isValidMobile);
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
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.INVESTOR_DESK);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		JsonObject msg;

		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		String dpId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.DP_ID)).getAsString();
		String clientIdFolioNo = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CLIENT_ID_FOLIO_NO)).getAsString();
		String contactNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CONTACT_NUMBER)).getAsString();
		String writeQuery = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.WRITE_QUERY))
				.getAsString();

		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		dataJson.addProperty(DBConstants.Columns.FORM_URL, formUrl);
		dataJson.addProperty(DBConstants.Columns.NAME, name);
		dataJson.addProperty(DBConstants.Columns.EMAIL_ID, email);
		dataJson.addProperty(DBConstants.Columns.DP_ID, dpId);
		dataJson.addProperty(DBConstants.Columns.CLIENT_ID_FOLIO_NO, clientIdFolioNo);
		dataJson.addProperty(DBConstants.Columns.MOBILE_NO, contactNumber);
		dataJson.addProperty(DBConstants.Columns.WRITE_QUERY, writeQuery);
		dataJson.addProperty(DBConstants.Columns.REF_ID, sequenceNo);
		dataJson.addProperty(DBConstants.Columns.SOURCE, source);
		dataJson.addProperty(DBConstants.Columns.SUB_SOURCE, subSource);
		dataJson.addProperty(DBConstants.Columns.TERM_SOURCE, termSource);
		loggerService.debug(Literals.Response.INVESTOR_DESK_SMTP_REQUEST_OBJECT+ dataJson,true);
		String declaration = emailFormHelperConfigService.getHdfcConfig().get("investorDeskDeclarations");
		requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.INVESTOR_DESK);
			loggerService.debug("Investor Desk form  Marg Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}

		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("investorDeskToEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("investorDeskSubject"), templateString, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("investorDeskCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("investorDeskBCCEmailIDs"));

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
			loggerService.debug(Literals.Response.INVESTOR_DESK_SMTP_REQUEST_OBJECT+ dataJson,true);
			SendInvestorDestModel sendInvestorDestModel = mapper.readValue(dataJson.toString(),
					SendInvestorDestModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendInvestorDestModel);
			LOGGER.debug("Investor Desk SMTP SendRecurring PlansOnEmail -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug(Literals.Response.INVESTOR_DESK_SMTP_REQUEST_OBJECT, dataJsonObj);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.INVESTOR_DESK)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("Investor Desk SMTP DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("Investor Desk SMTP DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_INVESTOR_DESK_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_INVESTOR_DESK_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_INVESTOR_DESK_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			log.error(HdfcUtility.writeException(e));
			throw new ServiceException("Send Investor Desk API failed", -1);
		}
		return msg.toString();
	}
}
