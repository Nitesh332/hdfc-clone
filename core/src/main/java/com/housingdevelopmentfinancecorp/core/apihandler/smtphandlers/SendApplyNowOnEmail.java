package com.housingdevelopmentfinancecorp.core.apihandler.smtphandlers;

import javax.jcr.RepositoryException;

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
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.models.apimodels.AcadamicDetailsModel;
import com.housingdevelopmentfinancecorp.core.models.apimodels.SendApplyNowModel;
import com.housingdevelopmentfinancecorp.core.models.apimodels.WorkExpModel;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;
import com.housingdevelopmentfinancecorp.core.services.EmailFormHelperConfigService;
import com.housingdevelopmentfinancecorp.core.services.GenerateSequenceNoService;
import com.housingdevelopmentfinancecorp.core.services.HDFCCommonService;
import com.housingdevelopmentfinancecorp.core.services.HdfcEmailService;
import com.housingdevelopmentfinancecorp.core.services.OperationsOnAmazonS3Service;
import com.housingdevelopmentfinancecorp.core.services.SmtpService;
import com.housingdevelopmentfinancecorp.core.utils.ValidationUtils;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.APPLY_NOW })
public class SendApplyNowOnEmail implements APIHandlerService {

	private final Logger log = LoggerFactory.getLogger(this.getClass());
	@Reference
	private SmtpService smtpService;
	@Reference
	private HdfcEmailService hdfcEmailService;
	@Reference
	private HDFCCommonService hdfcCommonService;
	@Reference
	private EmailFormHelperConfigService emailFormHelperConfigService;
	@Reference
	private OperationsOnAmazonS3Service operationsOnAmazonS3Service;

	@Reference
	private GenerateSequenceNoService generateSequenceNoService;

	@Override
	public boolean validateRequest(JsonObject requestJson) throws ValidationException {
		String apiName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.API_NAME))
				.getAsString();
		if (apiName.isEmpty()) {
			throw new ValidationException("API Name Can't be empty", -1);
		}
		String formName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FORM_NAME))
				.getAsString();
		if (formName.isEmpty()) {
			throw new ValidationException("Form Name Can't be empty", -1);
		}
		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		if (formUrl.isEmpty()) {
			throw new ValidationException("Form Url Can't be empty", -1);
		}
		String title = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.TITLE))
				.getAsString();
		if (title.isEmpty() || !ValidationUtils.isValidAlphanumeric(title)) {
			throw new ValidationException("Invalid Title", -1);
		}

		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		if (name.isEmpty() || !ValidationUtils.isValidName(name)) {
			throw new ValidationException("Invalid Name", -1);
		}
		String emailId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		if (emailId.isEmpty() || !ValidationUtils.isValidEmail(emailId)) {
			throw new ValidationException("Invalid Email ID", -1);
		}
		String dob = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.DOB)).getAsString();
		if (dob.isEmpty() || !ValidationUtils.isValidAlphanumeric(dob)) {
			throw new ValidationException("Invalid DOB", -1);
		}
		String gender = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.GENDER))
				.getAsString();
		if (gender.isEmpty() || !ValidationUtils.isValidAlphanumeric(gender)) {
			throw new ValidationException("Invalid Gender", -1);
		}
		String maritalStatus = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MARITAL_STATUS)).getAsString();
		if (maritalStatus.isEmpty() || !ValidationUtils.isValidAlphanumeric(maritalStatus)) {
			throw new ValidationException("Invalid Marital Status", -1);
		}
		String presState = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PRESENT_STATE))
				.getAsString();
		if (presState.isEmpty() || !ValidationUtils.isValidAlphanumeric(presState)) {
			throw new ValidationException("Invalid Present State", -1);
		}
		String presCity = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PRESENT_CITY))
				.getAsString();
		if (presCity.isEmpty() || !ValidationUtils.isValidAlphanumeric(presCity)) {
			throw new ValidationException("Invalid Present City", -1);
		}
		String permState = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PERMANENT_STATE))
				.getAsString();
		if (permState.isEmpty() || !ValidationUtils.isValidAlphanumeric(permState)) {
			throw new ValidationException("Invalid Permanent State", -1);
		}
		String permCity = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PERMANENT_CITY))
				.getAsString();
		if (permCity.isEmpty() || !ValidationUtils.isValidAlphanumeric(presCity)) {
			throw new ValidationException("Invalid Permanent City", -1);
		}
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		if (mobileNo.isEmpty() || !ValidationUtils.isValidMobile(mobileNo)) {
			throw new ValidationException("Invalid Mobile No", -1);
		}
		String altMobileNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.ALT_MOBILE_NO))
				.getAsString();
		if (altMobileNo.isEmpty() || !ValidationUtils.isValidMobile(altMobileNo)) {
			throw new ValidationException("Invalid Alternative Mobile No", -1);
		}
		String prefState = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PREFERRED_STATE))
				.getAsString();
		if (prefState.isEmpty() || !ValidationUtils.isValidAlphanumeric(prefState)) {
			throw new ValidationException("Invalid Preferred State", -1);
		}
		String prefCity = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PREFERRED_CITY))
				.getAsString();
		if (prefCity.isEmpty() || !ValidationUtils.isValidAlphanumeric(prefCity)) {
			throw new ValidationException("Invalid Preferred City,-1");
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
		String sequenceNo = "";
		sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.APPLY_NOW);
		JsonObject templateObj = new JsonObject();
		JsonObject dataJson = new JsonObject();
		JsonObject academicDataJson = new JsonObject();
		JsonObject workDataJson = new JsonObject();

		String formUrl = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.FORM_URL))
				.getAsString();
		String jobId = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.JOB_ID))
				.getAsString();
		String title = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.TITLE))
				.getAsString();
		String name = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.NAME)).getAsString();
		String email = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ID))
				.getAsString();
		String dob = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.DOB)).getAsString();
		String gender = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.GENDER))
				.getAsString();
		String maritalStatus = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.MARITAL_STATUS)).getAsString();
		String language = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.LANGUAGE))
				.getAsString();
		String otherLanguage = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.OTHER_LANGUAGE)).getAsString();
		String presState = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PRESENT_STATE))
				.getAsString();
		String presCity = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PRESENT_CITY))
				.getAsString();
		String permanentAddress = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.PERMANENTS_ADDRESS)).getAsString();
		String permState = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PERMANENT_STATE))
				.getAsString();
		String permCity = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PERMANENT_CITY))
				.getAsString();
		String mobileNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantFE.MOBILENO))
				.getAsString();
		String altMobileNo = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.ALT_MOBILE_NO))
				.getAsString();

		dataJson.addProperty(DBConstants.Columns.TITLE, title);
		dataJson.addProperty(DBConstants.Columns.JOB_ID, jobId);
		dataJson.addProperty(DBConstants.Columns.NAME, name);
		dataJson.addProperty(DBConstants.Columns.EMAIL_ID, email);
		dataJson.addProperty(DBConstants.Columns.DOB, dob);
		dataJson.addProperty(DBConstants.Columns.GENDER, gender);
		dataJson.addProperty(DBConstants.Columns.MARITAL_STATUS, maritalStatus);
		dataJson.addProperty(DBConstants.Columns.LANGUAGE, language);
		dataJson.addProperty(DBConstants.Columns.OTHER_LANGUAGE, otherLanguage);
		dataJson.addProperty(DBConstants.Columns.PRESENT_STATE, presState);
		dataJson.addProperty(DBConstants.Columns.PRESENT_CITY, presCity);
		dataJson.addProperty(DBConstants.Columns.PERMANENT_ADDRESS, permanentAddress);
		dataJson.addProperty(DBConstants.Columns.PERMANENT_STATE, permState);
		dataJson.addProperty(DBConstants.Columns.PERMANENT_CITY, permCity);
		dataJson.addProperty(DBConstants.Columns.MOBILE_NO, mobileNo);
		dataJson.addProperty(DBConstants.Columns.ALT_MOBILE_NO, altMobileNo);

		templateObj.addProperty(Literals.SmtpConstants.JOB_ID, jobId);
		templateObj.addProperty(Literals.SmtpConstants.TITLE, title);
		templateObj.addProperty(Literals.SmtpConstants.NAME, name);
		templateObj.addProperty(Literals.SmtpConstants.EMAIL_ID, email);
		templateObj.addProperty(Literals.SmtpConstants.DOB, dob);
		templateObj.addProperty(Literals.SmtpConstants.GENDER, gender);
		templateObj.addProperty(Literals.SmtpConstants.MARITAL_STATUS, maritalStatus);
		templateObj.addProperty(Literals.SmtpConstants.LANGUAGE, language);
		templateObj.addProperty(Literals.SmtpConstants.OTHER_LANGUAGE, otherLanguage);
		templateObj.addProperty(Literals.SmtpConstants.PRESENT_STATE, presState);
		templateObj.addProperty(Literals.SmtpConstants.PRESENT_CITY, presCity);
		templateObj.addProperty(Literals.SmtpConstants.PERMANENT_ADDRESS, permanentAddress);
		templateObj.addProperty(Literals.SmtpConstants.PERMANENT_STATE, permState);
		templateObj.addProperty(Literals.SmtpConstants.PERMANENT_CITY, permCity);
		templateObj.addProperty(Literals.CommonApiConstantFE.MOBILENO, mobileNo);
		templateObj.addProperty(Literals.SmtpConstants.ALT_MOBILE_NO, altMobileNo);

		JsonObject jsonObject = new JsonObject();
		ObjectMapper mapper = new ObjectMapper();
		AnnotationIntrospector sis = mapper.getSerializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector dis = mapper.getDeserializationConfig().getAnnotationIntrospector();
		AnnotationIntrospector is1 = AnnotationIntrospector.pair(sis, new EncryptData.EncryptDataAnnotationIntrospector());
		AnnotationIntrospector is2 = AnnotationIntrospector.pair(dis, new EncryptData.EncryptDataAnnotationIntrospector());
		mapper.setAnnotationIntrospectors(is1, is2);

		StringBuilder builder = new StringBuilder();
		if (requestJson.has(HdfcHomeLoanConstants.ACADEMICS)) {
			String templateString = "";
			JsonArray arrayString = new JsonArray();
			JsonArray jsonArray = JsonUtility.getIfJsonArray.apply(requestJson.get(HdfcHomeLoanConstants.ACADEMICS))
					.getAsJsonArray();
			for (JsonElement elmt : jsonArray) {
				try {
					JsonObject obj = elmt.getAsJsonObject();
					String qualification = JsonUtility.getIfJsonPrimitive
							.apply(obj.get(Literals.SmtpConstants.QUALIFICATION)).getAsString();
					String repId = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.REF_ID))
							.getAsString();
					String fieldstudy = JsonUtility.getIfJsonPrimitive
							.apply(obj.get(Literals.SmtpConstants.FIELD_STUDY)).getAsString();
					String institute = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.INSTITUTE))
							.getAsString();
					String university = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.UNIVERSITY))
							.getAsString();
					String percentage = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.PERCENTAGE))
							.getAsString();
					String passingYear = JsonUtility.getIfJsonPrimitive
							.apply(obj.get(Literals.SmtpConstants.PASSING_YEAR)).getAsString();

					jsonObject.addProperty(Literals.SmtpConstants.QUALIFICATION, qualification);
					jsonObject.addProperty(Literals.SmtpConstants.REF_ID, repId);
					jsonObject.addProperty(Literals.SmtpConstants.INSTITUTE, institute);
					jsonObject.addProperty(Literals.SmtpConstants.UNIVERSITY, university);
					jsonObject.addProperty(Literals.SmtpConstants.FIELD_STUDY, fieldstudy);
					jsonObject.addProperty(Literals.SmtpConstants.PASSING_YEAR, passingYear);
					jsonObject.addProperty(Literals.SmtpConstants.PERCENTAGE, percentage);

					academicDataJson.addProperty(Literals.SmtpModel.FORM_URL, formUrl);
					academicDataJson.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
					academicDataJson.addProperty(Literals.SmtpModel.QUALIFICATION, qualification);
					academicDataJson.addProperty(Literals.SmtpModel.REP_ID, repId);
					academicDataJson.addProperty(Literals.SmtpModel.INSTITUTE, institute);
					academicDataJson.addProperty(Literals.SmtpModel.UNIVERSITY, university);
					academicDataJson.addProperty(Literals.SmtpModel.FIELD_STUDY, fieldstudy);
					academicDataJson.addProperty(Literals.SmtpModel.PASSING_YEAR, passingYear);
					academicDataJson.addProperty(Literals.SmtpModel.PERCENTAGE, percentage);
					templateString = smtpService.getFinalMessageForApplyNow(academicDataJson,
							Literals.Handlers.APPLY_NOW);
					arrayString.add(templateString);

						AcadamicDetailsModel sendrecurringPlansOnEmail = mapper.readValue(academicDataJson.toString(),
								AcadamicDetailsModel.class);
						String dbJsonStr = mapper.writeValueAsString(sendrecurringPlansOnEmail);
						JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();

						JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder
								.builder().setData(dataJsonObj)
								.setIdentifier(DBConstants.DBIdentifiers.ACADEMIC_DETAILS)
								.setOperationType(DBConstants.OperationType.INSERT).build();
						JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
						String operationStatus = JsonUtility.getIfJsonPrimitive
								.apply(executeObj.get(DBConstants.OPERATION_STATUS)).getAsString();
						if (operationStatus.equalsIgnoreCase(HdfcHomeLoanConstants.FAILURE)) {
							log.error(JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE))
									.getAsString());
							throw new ServiceException("Insertion in Academics details table  failed", -1);
						}
					String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
					JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
						if (result.size() < 1) {
							throw new ServiceException("Insertion in Academics details table failed", -1);
						}
						long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
						if (insertStatus < 1) {
							throw new ServiceException("Insertion Academics details table failed", -1);
						}
				} catch (JsonProcessingException | LoginException | RepositoryException |ServiceException e) {
					throw new ServiceException("Send Apply Now API failed", -1);
				}
			}
			for (JsonElement string : arrayString) {
				builder.append(string.getAsString()).append("\n");
			}
		}

		StringBuilder builder1 = new StringBuilder();
		if (requestJson.has(Literals.SmtpConstants.WORK_EXP)) {
			String templateString = "";
			JsonArray arrayString = new JsonArray();
			JsonArray jsonArray = JsonUtility.getIfJsonArray.apply(requestJson.get(Literals.SmtpConstants.WORK_EXP))
					.getAsJsonArray();
			for (JsonElement elmt : jsonArray) {
				try {
					JsonObject obj = elmt.getAsJsonObject();
					String companyName = JsonUtility.getIfJsonPrimitive
							.apply(obj.get(Literals.SmtpConstants.COMPANY_NAME)).getAsString();
					String repId = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.REF_ID))
							.getAsString();
					String designation = JsonUtility.getIfJsonPrimitive
							.apply(obj.get(Literals.SmtpConstants.DESIGNATION)).getAsString();
					String fromMonth = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.FROM_MONTH))
							.getAsString();
					String fromYear = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.FROM_YEAR))
							.getAsString();
					String toMonth = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.TO_MONTH))
							.getAsString();
					String toYear = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.TO_YEAR))
							.getAsString();
					String industry = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.INDUSTRY))
							.getAsString();
					String ctc = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.CTC))
							.getAsString();
					String jobDesc = JsonUtility.getIfJsonPrimitive.apply(obj.get(Literals.SmtpConstants.JOB_DESC))
							.getAsString();
					String currentCompany = JsonUtility.getIfJsonPrimitive
							.apply(obj.get(Literals.SmtpConstants.CURRENT_COMPANY)).getAsString();
					if (currentCompany.isEmpty()) {
						workDataJson.addProperty(Literals.SmtpModel.CURRENT_COMPANY, "false");
					} else {
						workDataJson.addProperty(Literals.SmtpModel.CURRENT_COMPANY, currentCompany);
					}
					jsonObject.addProperty(Literals.SmtpConstants.COMPANY_NAME, companyName);
					jsonObject.addProperty(Literals.SmtpConstants.REF_ID, repId);
					jsonObject.addProperty(Literals.SmtpConstants.DESIGNATION, designation);
					jsonObject.addProperty(Literals.SmtpConstants.FROM_YEAR, fromYear);
					jsonObject.addProperty(Literals.SmtpConstants.FROM_MONTH, fromMonth);
					jsonObject.addProperty(Literals.SmtpConstants.TO_MONTH, toMonth);
					jsonObject.addProperty(Literals.SmtpConstants.TO_YEAR, toYear);
					jsonObject.addProperty(Literals.SmtpConstants.INDUSTRY, industry);
					jsonObject.addProperty(Literals.SmtpConstants.CTC, ctc);
					jsonObject.addProperty(Literals.SmtpConstants.JOB_DESC, jobDesc);


					workDataJson.addProperty(Literals.SmtpModel.FORM_URL, formUrl);
					workDataJson.addProperty(Literals.SmtpModel.COMPANY_NAME, companyName);
					workDataJson.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
					workDataJson.addProperty(Literals.SmtpModel.REP_ID, repId);
					workDataJson.addProperty(Literals.SmtpModel.DESIGNATION, designation);
					workDataJson.addProperty(Literals.SmtpModel.FROM_YEAR, fromYear);
					workDataJson.addProperty(Literals.SmtpModel.FROM_MONTH, fromMonth);
					workDataJson.addProperty(Literals.SmtpModel.TO_MONTH, toMonth);
					workDataJson.addProperty(Literals.SmtpModel.TO_YEAR, toYear);
					workDataJson.addProperty(Literals.SmtpModel.INDUSTRY, industry);
					workDataJson.addProperty(Literals.SmtpModel.CTC, ctc);
					workDataJson.addProperty(Literals.SmtpModel.JOB_DESCRIPTION, jobDesc);

					templateString = smtpService.getFinalMessageForApplyNow(workDataJson, "");
					arrayString.add(templateString);
					try {
						WorkExpModel workExpModel = mapper.readValue(workDataJson.toString(), WorkExpModel.class);
						String dbJsonStr = mapper.writeValueAsString(workExpModel);
						JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();

						JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder
								.builder().setData(dataJsonObj).setIdentifier(DBConstants.DBIdentifiers.WORK_EXPERIENCE)
								.setOperationType(DBConstants.OperationType.INSERT).build();
						JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
						String operationStatus = JsonUtility.getIfJsonPrimitive
								.apply(executeObj.get(DBConstants.OPERATION_STATUS)).getAsString();
						if (operationStatus.equalsIgnoreCase(HdfcHomeLoanConstants.FAILURE)) {
							log.error(JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE))
									.getAsString());
							throw new ServiceException(Literals.Response.INSERTION_IN_WORK_EXPERIENCE_API_FAILED, -1);
						}
						String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
						JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
						if (result.size() < 1) {
							throw new ServiceException(Literals.Response.INSERTION_IN_WORK_EXPERIENCE_API_FAILED, -1);
						}
						long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
						if (insertStatus < 1) {
							throw new ServiceException(Literals.Response.INSERTION_IN_WORK_EXPERIENCE_API_FAILED, -1);
						}
					} catch (JsonProcessingException e) {
						throw new ServiceException("Send Apply Now API failed", -1);
					}
				} catch (ServiceException | LoginException | RepositoryException e) {
					log.error(HdfcUtility.writeException(e));
				}
			}
			for (JsonElement string : arrayString) {
				builder1.append(string.getAsString()).append("\n");
			}
		}

		String arrayString = builder.append(builder1).toString();

		dataJson.addProperty(Literals.SmtpConstants.ARRAY_STRING, arrayString);

		String prefState = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PREFERRED_STATE))
				.getAsString();
		String prefCity = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.PREFERRED_CITY))
				.getAsString();
		String relativeCurrentlyWorking = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.RELATIVE_CURRENTLY_WORKING)).getAsString();
		String relativeName = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.RELATIVE_NAME)).getAsString();
		String relationship = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.RELATIONSHIP))
				.getAsString();
		String location = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.LOCATION))
				.getAsString();
		String appearedForAnInterview = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.APPEARED_FOR_AN_INTERVIEW)).getAsString();
		String interviewProfile = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.INTERVIEW_PROFILE)).getAsString();
		String interviewLocation = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.INTERVIEW_LOCATION)).getAsString();
		String fileType = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FILE_TYPE))
				.getAsString();
		String fileName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FILE_NAME))
				.getAsString();
		String emailAttachment = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.SmtpConstants.EMAIL_ATTACHMENT)).getAsString();
		String consentContent = JsonUtility.getIfJsonPrimitive
				.apply(requestJson.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
		String source = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
		String subSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.SUB_SOURCE))
				.getAsString();
		String termSource = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.AuctionPropertyFE.TERM_SOURCE))
				.getAsString();

		templateObj.addProperty(Literals.SmtpConstants.PREFERRED_STATE, prefState);
		templateObj.addProperty(Literals.SmtpConstants.PREFERRED_CITY, prefCity);
		templateObj.addProperty(Literals.SmtpConstants.RELATIVE_CURRENTLY_WORKING, relativeCurrentlyWorking);
		templateObj.addProperty(Literals.SmtpConstants.RELATIVE_NAME, relativeName);
		templateObj.addProperty(Literals.SmtpConstants.RELATIONSHIP, relationship);
		templateObj.addProperty(Literals.SmtpConstants.LOCATION, location);
		templateObj.addProperty(Literals.SmtpConstants.APPEARED_FOR_AN_INTERVIEW, appearedForAnInterview);
		templateObj.addProperty(Literals.SmtpConstants.INTERVIEW_PROFILE, interviewProfile);
		templateObj.addProperty(Literals.SmtpConstants.INTERVIEW_LOCATION, interviewLocation);
		JsonObject s3Object = operationsOnAmazonS3Service.storePdfInS3Bucket(fileName, emailAttachment, fileType,
				Integer.parseInt(sequenceNo));
		dataJson.addProperty(DBConstants.Columns.AWS_S3_URL,
				JsonUtility.getIfJsonPrimitive.apply(s3Object.get(Literals.SmtpConstants.PDF_FILE_URL)).getAsString());
		dataJson.addProperty(Literals.SmtpModel.FORM_URL, formUrl);
		dataJson.addProperty(Literals.SmtpModel.TITLE, title);
		dataJson.addProperty(Literals.SmtpModel.NAME, name);
		dataJson.addProperty(Literals.SmtpModel.EMAIL_ID, email);
		dataJson.addProperty(Literals.SmtpModel.DOB, dob);
		dataJson.addProperty(Literals.SmtpModel.GENDER, gender);
		dataJson.addProperty(Literals.SmtpModel.MARITAL_STATUS, maritalStatus);
		dataJson.addProperty(Literals.SmtpModel.LANGUAGE, language);
		dataJson.addProperty(Literals.SmtpModel.OTHER_LANGUAGE, otherLanguage);
		dataJson.addProperty(Literals.SmtpModel.PRESENT_STATE, presState);
		dataJson.addProperty(Literals.SmtpModel.PRESENT_CITY, presCity);
		dataJson.addProperty(Literals.SmtpModel.PERMANENT_ADDRESS, permanentAddress);
		dataJson.addProperty(Literals.SmtpModel.PERMANENT_STATE, permState);
		dataJson.addProperty(Literals.SmtpModel.PERMANENT_CITY, permCity);
		dataJson.addProperty(Literals.SmtpModel.MOBILE_NO, mobileNo);
		dataJson.addProperty(Literals.SmtpModel.ALT_MOBILE_NO, altMobileNo);
		dataJson.addProperty(Literals.SmtpModel.PREFERRED_STATE, prefState);
		dataJson.addProperty(Literals.SmtpModel.PREFERRED_CITY, prefCity);
		dataJson.addProperty(Literals.SmtpModel.RELATIVE_CURRENTLY_WORKING, relativeCurrentlyWorking);
		dataJson.addProperty(Literals.SmtpModel.RELATIVE_NAME, relativeName);
		dataJson.addProperty(Literals.SmtpModel.RELATIONSHIP, relationship);
		dataJson.addProperty(Literals.SmtpModel.LOCATION, location);
		dataJson.addProperty(Literals.SmtpModel.APPEARED_FOR_AN_INTERVIEW, appearedForAnInterview);
		dataJson.addProperty(Literals.SmtpModel.INTERVIEW_PROFILE, interviewProfile);
		dataJson.addProperty(Literals.SmtpModel.INTERVIEW_LOCATION, interviewLocation);
		dataJson.addProperty(Literals.SmtpModel.FILE_NAME, fileName);
		dataJson.addProperty(Literals.SmtpModel.FILE_TYPE, fileType);
		dataJson.addProperty(Literals.SmtpModel.FILE_BASE64, emailAttachment);
		dataJson.addProperty(Literals.SmtpModel.REF_ID, sequenceNo);
		dataJson.addProperty(Literals.SmtpModel.SOURCE, source);
		dataJson.addProperty(Literals.SmtpModel.SUB_SOURCE, subSource);
		dataJson.addProperty(Literals.SmtpModel.TERM_SOURCE, termSource);

		templateObj.addProperty(Literals.SmtpConstants.FILE_NAME, fileName);
		if (consentContent.equalsIgnoreCase("Y")) {
			String declaration = emailFormHelperConfigService.getHdfcConfig()
					.get(Literals.SmtpConstants.SEND_EMAIL_APPLY_NOW_DECLARATIONS);
			templateObj.addProperty(Literals.SmtpConstants.DECLARATION, declaration);
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, consentContent);

		} else {
			dataJson.addProperty(Literals.SmtpModel.CONSENT_CONTENT, "N/A");

		}
		String templateString = null;
		try {
			templateString = smtpService.getFinalMessage(dataJson, Literals.Handlers.APPLY_NOW);

		} catch (LoginException | RepositoryException e) {
			log.error(HdfcUtility.writeException(e));
		}
		boolean mailStatus = hdfcEmailService.sendEmail(
				emailFormHelperConfigService.getHdfcConfig().get(Literals.SmtpConstants.SEND_EMAIL_APPLY_NOW_EMAIL_IDS),
				emailFormHelperConfigService.getHdfcConfig().get(Literals.SmtpConstants.SEND_EMAIL_APPLY_NOW_SUBJECT),
				templateString, emailAttachment, fileType, fileName,
				emailFormHelperConfigService.getHdfcConfig()
						.get(Literals.SmtpConstants.SEND_EMAIL_APPLY_NOW_CC_EMAIL_IDS),
				emailFormHelperConfigService.getHdfcConfig()
						.get(Literals.SmtpConstants.SEND_EMAIL_APPLY_NOW_BCC_EMAIL_IDS));
		log.info("status :{}", mailStatus);
		JsonObject msg;
		if (mailStatus) {
			msg = HdfcUtility.responseObject(true, sequenceNo);
		} else {
			msg = HdfcUtility.responseObject(false, sequenceNo);
		}
		dataJson.addProperty(Literals.SmtpModel.REQUEST, requestJson.toString());
		dataJson.addProperty(Literals.SmtpModel.RESPONSE, msg.toString());
		dataJson.remove(Literals.SmtpConstants.ARRAY_STRING);
		try {
			SendApplyNowModel sendApplyNowModel = mapper.readValue(dataJson.toString(), SendApplyNowModel.class);
			String dbJsonStr = mapper.writeValueAsString(sendApplyNowModel);
			JsonObject dataJsonObj = JsonUtility.parseAsJsonObject.apply(dbJsonStr).getAsJsonObject();

			JsonObject dbRequest = com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel.Builder.builder()
					.setData(dataJsonObj).setIdentifier(Literals.Handlers.APPLY_NOW)
					.setOperationType(DBConstants.OperationType.INSERT).build();

			JsonObject executeObj = hdfcCommonService.executeLambdaAPI(dbRequest);
			String operationStatus = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.OPERATION_STATUS))
					.getAsString();
			if (operationStatus.equalsIgnoreCase(HdfcHomeLoanConstants.FAILURE)) {
				log.error(
						JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
				throw new ServiceException(Literals.Response.INSERTION_IN_APPLY_NOW_API_FAILED, -1);
			}
			String resultStr = JsonUtility.getIfJsonPrimitive.apply(executeObj.get(DBConstants.RESULT)).getAsString();
			JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
			if (result.size() < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_APPLY_NOW_API_FAILED, -1);
			}
			long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
			if (insertStatus < 1) {
				throw new ServiceException(Literals.Response.INSERTION_IN_APPLY_NOW_API_FAILED, -1);
			}
		} catch (JsonProcessingException e) {
			throw new ServiceException("Send Apply now  API failed", -1);
		}

		return msg.toString();
	}
}
