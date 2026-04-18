package com.housingdevelopmentfinancecorp.core.apihandler.smtphandlers;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

import javax.jcr.RepositoryException;

import com.housingdevelopmentfinancecorp.core.services.*;
import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.commons.io.IOUtils;
import org.apache.sling.api.resource.LoginException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.Rendition;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.AnnotationIntrospector;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendDSAModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.DIRECT_SELLING_AGENT })
public class SendDSAOnEmail implements APIHandlerService {

	@Reference
	private SmtpService smtpService;

	@Reference
	private HdfcEmailService hdfcEmailService;

	@Reference
	private ResourceHelper resourceHelper;
	@Reference
	private HDFCCommonService hdfcCommonService;

	@Reference
	private EmailAttachmentService emailAttachmentService;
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
		CheckPropertyUtils.validateField( "Name", name,ValidationUtils::isValidName);
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL)).getAsString();
		CheckPropertyUtils.validateField( "Email Id", email,ValidationUtils::isValidEmail);
		String contactNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CONTACT_NUMBER)).getAsString();
		CheckPropertyUtils.validateField( " Contact Number", contactNumber,ValidationUtils::isValidMobile);
		String businessSourcingCity = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.BUSINESS_SOURCING_CITY)).getAsString();
		CheckPropertyUtils.checkFieldEmpty(businessSourcingCity,"Business Sourcing City Can't be empty");

		String selectProduct = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.SELECT_PRODUCT)).getAsString();
		CheckPropertyUtils.checkFieldEmpty(selectProduct,"Select Product Can't be empty");
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		CheckPropertyUtils.validateField("Pincode",pincode,ValidationUtils::isValidPincode);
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
			sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.DSA);
		} catch (ServiceException e) {
			log.error(HdfcUtility.writeException(e));
		}

		JsonObject jsonObject = new JsonObject();
		JsonObject dataJson = new JsonObject();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL))
				.getAsString();
		String contactNumber = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.CONTACT_NUMBER)).getAsString();
		String businessSourcingCity = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.BUSINESS_SOURCING_CITY)).getAsString();
		String selectProduct = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.SELECT_PRODUCT)).getAsString();
		String pincode = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyBE.PINCODE))
				.getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig()
					.get(Literals.SmtpConstants.SEND_EMAIL_HDFC_DIRECT_SELLING_AGENT_DECLARTIONS);
			requestJson.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, declaration);
		} else {
			dataJson.addProperty(DBConstants.Columns.CONSENT_CONTENT, "N/A");
		}

		dataJson.addProperty(DBConstants.Columns.FORM_URL, formUrl);
		dataJson.addProperty(DBConstants.Columns.NAME, name);
		dataJson.addProperty(DBConstants.Columns.EMAIL_ID, email);
		dataJson.addProperty(DBConstants.Columns.PRODUCT, selectProduct);
		dataJson.addProperty(DBConstants.Columns.BUSINESS_SOURCING_CITY, businessSourcingCity);
		dataJson.addProperty(DBConstants.Columns.MOBILE_NO, contactNumber);
		dataJson.addProperty(DBConstants.Columns.PINCODE, pincode);
		dataJson.addProperty(DBConstants.Columns.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);
		loggerService.debug("DSA Email  API Request Object -->{}"+ dataJson,true);
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.DIRECT_SELLING_AGENT);
			loggerService.debug("DSA Email Template String --> {}"+templateString,true);
		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		String toEmailIDs = businessSource().get(businessSourcingCity);

		boolean mailStatus = hdfcEmailService.sendEmail(toEmailIDs,
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHDFCDirectSellingAgentSubject"),
				templateString, "", "", "",
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHDFCDirectSellingAgentCCEmailIDs"),
				emailFormHelperConfigService.getHdfcConfig().get("sendEmailHDFCDirectSellingAgentBCCEmailIDs"));
		log.info("status :{}", mailStatus);
		JsonObject msg;
		if (mailStatus) {
			msg = HdfcUtility.responseObject(true, sequenceNo);
		} else {
			msg = HdfcUtility.responseObject(false, sequenceNo);
		}
		dataJson.addProperty(DBConstants.Columns.REQUEST, requestJson.toString());
		dataJson.addProperty(DBConstants.Columns.RESPONSE, msg.toString());
		jsonObject.addProperty("status", mailStatus);
		ObjectMapper mapper = new ObjectMapper();
		AnnotationIntrospector sis = mapper.getSerializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector dis = mapper.getDeserializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector is1 = AnnotationIntrospector.pair(sis, new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = AnnotationIntrospector.pair(dis, new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);
		try {
			loggerService.debug("DSA Email  API Request Object -->{}"+ dataJson,true);
			SendDSAModel sendInvestorDestOnEmail = mapper.readValue(dataJson.toString(), SendDSAModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendInvestorDestOnEmail);
			LOGGER.debug("DSA  API SendRecurring PlansOnEmail -->{}", dbJsonStr);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();
			LOGGER.debug("DSA API Request Object -->{}", dataJsonObj);
			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.DIRECT_SELLING_AGENT)
					.setOperationType(DBConstants.OperationType.INSERT).build();
			LOGGER.debug("DSA API DB Request -->{}", dbRequest);
			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			LOGGER.debug("DSA API DB Response -->{}", executeObj);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			LOGGER.debug("DSA API DB Operation Status -->{}", operationStatus);
			if (operationStatus.equalsIgnoreCase("FAILURE")) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_DSA_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_DSA_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_DSA_API_FAILED, -1);
			}

		} catch (JsonProcessingException e) {
			throw new ServiceException("Send DSA API failed", -1);
		}

		return msg.toString();
	}

	public Map<String, String> businessSource() {
		Map<String, String> businessSource = new HashMap<>();

		/**
		 * 1. Read business_source_dam_file_path 2. Read JSON file from DAM using above
		 * path 3. Parse JSON String to JsonObject 4. Convert
		 * jsonObject.businessSources[] to Java Map 5. Return Java Map
		 **/
		JsonParser parser = new JsonParser();
		try {
			Asset asset = resourceHelper.getResourceResolver()
					.getResource(emailAttachmentService.getEmailConfig().get(HdfcHomeLoanConstants.BUSINESS_SOURCE))
					.adaptTo(Asset.class);
			Rendition rendition = asset.getOriginal();
			String data = IOUtils.toString(rendition.adaptTo(InputStream.class), StandardCharsets.UTF_8);
			JsonObject jsonObject = (JsonObject) parser.parse(data);
			JsonArray jsonArray = jsonObject.get(HdfcHomeLoanConstants.BUSINESS_SOURCE).getAsJsonArray();
			for (JsonElement obj : jsonArray) {
				JsonObject jsonObj = (JsonObject) obj;
				String city = jsonObj.get("city").getAsString();
				String email = jsonObj.get(HdfcHomeLoanConstants.EMAIL_DATA).getAsString();
				businessSource.put(city, email);
			}

		} catch (RuntimeException | LoginException | IOException e) {
			log.error("business_source Error :: {}", e.getMessage());
		}

		return businessSource;
	}
}
