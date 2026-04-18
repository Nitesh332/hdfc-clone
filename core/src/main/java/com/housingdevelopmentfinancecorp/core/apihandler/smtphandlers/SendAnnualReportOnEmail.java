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
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendAnnualReportModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

import static com.fasterxml.jackson.databind.AnnotationIntrospector.pair;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.ANNUAL_REPORT })
public class SendAnnualReportOnEmail implements APIHandlerService {

	@Reference
	private SmtpService smtpService;

	@Reference
	private HdfcEmailService hdfcEmailService;

	@Reference
	private EmailFormHelperConfigService emailFormHelperConfigService;

	@Reference
	private HDFCCommonService hdfcCommonService;

	@Reference
	private GenerateSequenceNoService generateSequenceNoService;

	private final Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	LoggerServiceHelper loggerServiceHelper;


	@Override
	public boolean validateRequest(JsonObject requestJson) throws ServiceException {
		String apiName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.API_NAME))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(apiName,"API Name Can't be empty");
		String formName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FORM_NAME))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty(formName,"Form Name Can't be empty");

		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		CheckPropertyUtils.checkFieldEmpty( formUrl,"Form Url Can't be empty");
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		CheckPropertyUtils.validateField("Name", name, ValidationUtils::isValidName);
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		CheckPropertyUtils.validateField( "Email Id", email,ValidationUtils::isValidEmail);
		String telephoneNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.TELEPHONE_NO))
				.getAsString();
		CheckPropertyUtils.validateField( "Telephone No", telephoneNo,ValidationUtils::isValidMobile);
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		CheckPropertyUtils.validateField( "Pincode", pincode,ValidationUtils::isValidPincode);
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
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SendAnnualReportOnEmail.class);
		String sequenceNo = "";
		try {
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.ANNUAL_REPORT);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}
		JsonObject dataJson = new JsonObject();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		String dpId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.DP_ID)).getAsString();
		String clientId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.CLIENT_ID))
				.getAsString();
		String folioNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FOLIO_NO))
				.getAsString();
		String telephoneNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.TELEPHONE_NO))
				.getAsString();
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
		dataJson.addProperty(Literals.SmtpModel.DP_ID, dpId);
		dataJson.addProperty(Literals.SmtpModel.CLIENT_ID, clientId);
		dataJson.addProperty(Literals.SmtpModel.FOLIO_NO, folioNo);
		dataJson.addProperty(Literals.SmtpModel.MOBILE_NO, telephoneNo);
		dataJson.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.PINCODE, pincode);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);

		String templateString = null;
		String consentContent = requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT).getAsString();
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig().get("annualReportsDeclarations");
			requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, declaration);
		} else {
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, "N/A");
		}
		loggerService.debug("AnnualReport Email  API Request Object -->{}"+dataJson,true);
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.ANNUAL_REPORT);
			loggerService.debug("AnnualReport Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}

		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get("annualReportsToEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("annualReportsSubject"), templateString, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("annualReportsCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("annualReportsBCCEmailIDs"));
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
		AnnotationIntrospector is1 = pair(sis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = pair(dis,
				new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);
		try {
			loggerService.debug("AnnualReport  API Request Object -->{}"+ dataJson,true);
			SendAnnualReportModel sendAnnualReportOnEmail = mapper.readValue(dataJson.toString(),
					SendAnnualReportModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendAnnualReportOnEmail);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			log.debug("AnnualReport  API Request Object -->{}", dataJsonObj);
			JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setData(dataJsonObj)
					.setIdentifier(Literals.Handlers.ANNUAL_REPORT).setOperationType(DBConstants.OperationType.INSERT)
					.build();
			log.debug("AnnualReport API DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			log.debug("AnnualReport API DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			log.debug("AnnualReport API DB Operation Status -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_ANNUAL_REPORT_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_ANNUAL_REPORT_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_ANNUAL_REPORT_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			log.error(HdfcUtility.writeException(e));
			throw new ServiceException("Send Annual Report API failed", -1);
		}
		return msg.toString();
	}
}
