package com.housingdevelopmentfinancecorp.core.apihandler;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.commons.LogMessageFormat;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
import com.housingdevelopmentfinancecorp.core.services.*;
import com.housingdevelopmentfinancecorp.core.utils.CheckPropertyUtils;
import org.apache.sling.api.resource.LoginException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import javax.jcr.RepositoryException;
import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.*;
@Component(service = APIHandlerService.class, immediate = true, property = {
        HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.GIVE_A_MISS_CALL_DBA})
public class GetACallBackHandler implements APIHandlerService {
    private static final Logger LOGGER = LoggerFactory.getLogger(GetACallBackHandler.class);
    @Reference
    private HttpService httpService;
    @Reference
    private AuthAPIService authAPIService;
    @Reference
    private HdfcAllSaleforceApiConfigService hdfcAllSaleforceApiConfigService;
    @Reference
    private APIHandlerServiceFactory apiHandlerServiceFactory;
    @Reference
    private HDFCCommonService hdfcCommonService;

    @Reference
    private GenerateSequenceNoService generateSequenceNoService;

    private Map<String, String> configMap;
    @Reference
    private ValidateRequestService validateRequestService;

    @Override
    public boolean validateRequest(JsonObject reqBody) throws ValidationException {
        return validateRequestService.getValidateRequest(reqBody);
    }
    @Reference
    LoggerServiceHelper loggerServiceHelper;
    @Override
    public String executeCall(JsonObject reqBody) throws ServiceException {
        JsonObject responseObject = httpService.executeAPICall(reqBody);
        if (Objects.isNull(responseObject)) {
            throw new ServiceException("Returned an empty response");
        }
        return responseObject.toString();
    }

    @Override
    public String createAPIRequest(JsonObject reqBody) throws ServiceException {
        LoggerService loggerService = loggerServiceHelper.createLoggerService(GetACallBackHandler.class);
        String mobileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.MOBILENO)).getAsString();
        String salutation = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.SALUTATION)).getAsString();
        String firstName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.FIRSTNAME)).getAsString();
        String middleName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.MIDDLENAME)).getAsString();
        String lastName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LASTNAME)).getAsString();
        lastName=lastName.isEmpty()?("Missed Call"):lastName;
        String consentContent = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.CONSENT_CONTENT)).getAsString();
        String maritalStatus = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.MARITALSTATUS)).getAsString();
        String dob = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.DOB)).getAsString();
        String gender = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.GENDER)).getAsString();
        String primaryEmail = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PRIMARYEMAIL)).getAsString();
        String primaryMobile = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PRIMARYMOBILE)).getAsString();
        String emailId = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantFE.EMAIL_ID)).getAsString();
        String mobileNo2 = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.MOBILENO2)).getAsString();
        String email2 = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.EMAIL2)).getAsString();
        String email3 = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.EMAIL3)).getAsString();
        String panCard = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PANCARD)).getAsString();
        String passport = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PASSPORT)).getAsString();
        String city = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("circle")).getAsString();
        String cityContact = JsonUtility.getIfJsonPrimitive.apply(reqBody.get("circle")).getAsString();
        String pincode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyBE.PINCODE)).getAsString();
        String loanAmount = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LOANAMOUNT)).getAsString();
        String propertyTypes = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PROPERTYTYPES)).getAsString();
        String loanTerm = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LOANTERM)).getAsString();
        String loanEligibility = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LOANELIGIBILITY)).getAsString();
        String last3yrITR = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LAST3YRITR)).getAsString();
        String propertyCost = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PROPERTYCOST)).getAsString();
        String profCode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PROPCODE)).getAsString();
        String salaryDeduction = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.SALARYDEDUCTION)).getAsString();
        String salaryMode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.SALARYMODE)).getAsString();
        String custRemarks = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.CUSTREMARKS)).getAsString();
        String userType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.USERTYPE)).getAsString();
        String onlineMktgFlag = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.ONLINEMKTGFLAG)).getAsString();
        String employmentType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.EMPLOYMENTTYPE)).getAsString();
        String residentType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.RESIDENTTYPE)).getAsString();
        String employerName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.EMPLOYER_NAME)).getAsString();
        String totalIncome = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.TOTALINCOME)).getAsString();
        String subVentionAmount = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.SUBVENTIONAMOUNT)).getAsString();
        String loanPurpose = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LOANPURPOSE)).getAsString();
        String country = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSBE.HDFC_DASH_COUNTRY_C)).getAsString();
        String groupProduct = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.GROUPPRODUCT)).getAsString();
        String productFamily = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PRODUCTFAMILY)).getAsString();
        String lmsCallingFlag = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.IMS_CALLING_FLAG)).getAsString();
        String lmsOriginBranch = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.LMSORIGINBRANCH)).getAsString();
        String ownContribution = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.OWNCONTRIBUTION)).getAsString();
        String aadharNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.AADHARNO)).getAsString();
        String applicantOtherIncome = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.APPLICANTOTHERINCOME)).getAsString();
        String applicationIncome = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.APPLICATIONINCOME)).getAsString();
        String propSelected = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.PROP_SELECTED)).getAsString();
        String existingFileNo = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.EXISTINGFILENO)).getAsString();
        String countryCode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.COUNTRYCODE)).getAsString();
        String projectName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.PROJECTNAME)).getAsString();
        String age = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.AGE)).getAsString();
        String refType = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSFE.REF_TYPE)).getAsString();
        String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SmtpConstants.FORM_NAME)).getAsString();
        String source = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuthTokenAPIConstants.SOURCE)).getAsString();
        String subSource = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.SUB_SOURCE)).getAsString();
        String termSource = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.AuctionPropertyFE.TERM_SOURCE)).getAsString();
        String hdfcDashMode = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceServiceRequestBE.HDFC_DASH_MODE_C)).getAsString();
        String mothlyObligation=JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.SalesforceLMSBE.HDFC_DASH_MONTHLY_OBLIGATION_C)).getAsString();

        JsonObject root = new JsonObject();
        String sequenceNo = generateSequenceNoService.generateSequenceNo(Literals.RefConstants.SFA);
        reqBody.addProperty(Literals.CommonApiConstantBE.REF_ID, sequenceNo);
        root.addProperty(Literals.SalesforceLMSBE.SALUTATION, salutation);
        root.addProperty(Literals.SalesforceLMSBE.FIRSTNAME, firstName);
        root.addProperty(Literals.SalesforceLMSBE.MIDDLENAME, middleName);
        root.addProperty(Literals.SalesforceLMSBE.LASTNAME, lastName);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_CITY_OF_CONTACT_C, cityContact);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMSLEADSOURCE_C, source);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMSLEADSUBSOURCE_C, subSource);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMSTERMSOURCE_TEXT_C, termSource);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMSREFID_C, sequenceNo);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMSREFTYPE_C, refType.isEmpty() ? "HDFC_SITE" : refType);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_WHATSAPP_CONSENT_C, "Y");
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_SMS_CONSENT_C, "Y");
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_VOICE_CONSENT_C, "Y");
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_SMS_CONSENT_DATE_C,
                getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_VOICE_CONSENT_DATE_C,
                getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_WHATSAPP_CONSENT_DATE_C,
                getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_CONSENT_CONTENT_C, consentContent);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_MARITAL_STATUS_C, CheckPropertyUtils.checkDefaultStringValue(maritalStatus,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_DATE_OF_BIRTH_C, CheckPropertyUtils.checkDefaultStringValue(dob,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_GENDER_C, CheckPropertyUtils.checkDefaultStringValue(gender,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PRIMARY_EMAIL_C, CheckPropertyUtils.checkDefaultStringValue(primaryEmail, ""));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PRIMARY_MOBILE_C, CheckPropertyUtils.checkDefaultStringValue(primaryMobile, "" ));
        root.addProperty(Literals.SalesforceLMSBE.EMAIL, emailId);
        root.addProperty(Literals.SalesforceLMSBE.MOBILEPHONE, mobileNo);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_MOBILE_2_C,CheckPropertyUtils.checkDefaultStringValue(mobileNo2,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_EMAIL_2_C,CheckPropertyUtils.checkDefaultStringValue(email2,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_EMAIL_3_C,CheckPropertyUtils.checkDefaultStringValue(email3,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PAN_C,CheckPropertyUtils.checkDefaultStringValue(panCard,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PASSPORT_C,CheckPropertyUtils.checkDefaultStringValue(passport,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_CITY_C, CheckPropertyUtils.checkDefaultStringValue(city, "Mumbai"));
        root.addProperty(Literals.SalesforceLMSBE.POSTALCODE, CheckPropertyUtils.checkDefaultStringValue(pincode,"400051"));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LOAN_AMOUNT_C, CheckPropertyUtils.checkDefaultIntegerValue(loanAmount,0));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PROPERTY_TYPES_C,CheckPropertyUtils.checkDefaultStringValue( propertyTypes,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LOAN_TERM_C,CheckPropertyUtils.checkDefaultStringValue(loanTerm,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LOAN_ELIGIBILITY_C,CheckPropertyUtils.checkDefaultStringValue(loanEligibility,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LAST_3YR_ITR_C,CheckPropertyUtils.checkDefaultStringValue(last3yrITR,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PROPERTY_COST_C,CheckPropertyUtils.checkDefaultStringValue( propertyCost,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PROF_CODE_C,CheckPropertyUtils.checkDefaultStringValue(profCode,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_SALARY_DEDUCTION_C,CheckPropertyUtils.checkDefaultStringValue(salaryDeduction,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_SALARY_MODE_C,CheckPropertyUtils.checkDefaultStringValue(salaryMode,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_CUST_REMARKS_C, custRemarks);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_USER_TYPE_C, CheckPropertyUtils.checkDefaultStringValue(userType,"HDFC" ));
        root.addProperty("HDFC_DASH_Mode__c",CheckPropertyUtils.checkDefaultStringValue(hdfcDashMode,null));
        root.addProperty(Literals.SalesforceLMSBE.ONLINE_MKTG_FLAG_C,CheckPropertyUtils.checkDefaultStringValue(onlineMktgFlag,null));
        root.addProperty(Literals.SalesforceLMSBE.EMPLOYMENT_TYPE_C, CheckPropertyUtils.checkDefaultStringValue(employmentType,"Salaried"));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_RESIDENT_TYPE_C, CheckPropertyUtils.checkDefaultStringValue(residentType, "RES"));
        root.addProperty(Literals.SalesforceLMSBE.EMPLOYER_NAME_C,CheckPropertyUtils.checkDefaultStringValue(employerName,null));
        root.addProperty(Literals.SalesforceLMSBE.TOTAL_INCOME_C, CheckPropertyUtils.checkDefaultDoubleValue(totalIncome,0.0));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_SUBVENTION_AMOUNT_C, CheckPropertyUtils.checkDefaultDoubleValue(subVentionAmount,0.0));
        root.addProperty(Literals.SalesforceLMSBE.LOAN_PURPOSE_C, loanPurpose);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_COUNTRY_C, CheckPropertyUtils.checkDefaultStringValue(country,"INDIA"));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_GROUP_PRODUCT_C, CheckPropertyUtils.checkDefaultStringValue(groupProduct,"RETAIL LOAN" ));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PRODUCT_FAMILY_C, productFamily);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMS_CALLING_FLAG_C,CheckPropertyUtils.checkDefaultStringValue(lmsCallingFlag,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_LMS_ORIGIN_BRANCH_C,CheckPropertyUtils.checkDefaultStringValue(lmsOriginBranch,null));
        root.addProperty(Literals.SalesforceLMSBE.OWN_CONTRIBUTION_C, CheckPropertyUtils.checkDefaultStringValue(ownContribution,null));
        root.addProperty(Literals.SalesforceLMSBE.AADHAR_NO_C,CheckPropertyUtils.checkDefaultStringValue(aadharNo,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_APPLICANT_OTHER_INCOME_C,CheckPropertyUtils.checkDefaultDoubleValue(applicantOtherIncome,0.0));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_APPLICATION_INCOME_C, CheckPropertyUtils.checkDefaultDoubleValue(applicationIncome,0.0));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_MONTHLY_OBLIGATION_C,CheckPropertyUtils.checkDefaultIntegerValue(mothlyObligation,0));
        root.addProperty(Literals.SalesforceLMSBE.PROPERTY_SELECTED_C, CheckPropertyUtils.checkDefaultStringValue(propSelected,"N"));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_EXISTING_FILE_NO_C, CheckPropertyUtils.checkDefaultStringValue(existingFileNo,null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_COUNTRY_CODE_C, countryCode);
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_PROJECT_NAME_C, CheckPropertyUtils.checkDefaultStringValue(projectName, null));
        root.addProperty(Literals.SalesforceLMSBE.HDFC_DASH_CUSTOMER_AGE_C, CheckPropertyUtils.checkDefaultIntegerValue(age, 0));
        loggerService.debug("Selesforce LMS API Request Object -->{}" + root, true);
        if (hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig().get("enableMissCall").equalsIgnoreCase("true")) {
            try {
                JsonObject salesforceLMSObj = reqBody.deepCopy();
                salesforceLMSObj.addProperty(DBConstants.Columns.REQUEST, root.toString());
                JsonObject dbObject = validateRequestService.generateDBDataJson(salesforceLMSObj);
                dbObject.addProperty(DBConstants.Columns.REF_ID, sequenceNo);
                dbObject.addProperty(Literals.LeadPushBE.WHATSAPP_CONSENT_FLAG, "Y");
                dbObject.addProperty(DBConstants.Columns.SMS_CONSENT_DT,
                        getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT));
                dbObject.addProperty(DBConstants.Columns.WHATSAPP_CONSENT_DT,
                        getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
                dbObject.addProperty(DBConstants.Columns.VOICE_CONSENT_DT,
                        getDateStringByTimeZone("IST", HdfcHomeLoanConstants.DATE_FORMAT_1));
                dbObject.addProperty(Literals.LeadPushBE.VOICE_CONSENT_FLAG, "Y");
                dbObject.addProperty(Literals.LeadPushBE.SMS_CONSENT_FLAG, "Y");

                JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setData(dbObject).setIdentifier(formName)
                        .setOperationType(DBConstants.OperationType.INSERT).build();
                LOGGER.debug("GetACallBack dbRequest Object -->{}", dbRequest);
                JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbRequest);
                LOGGER.debug("GetACallBack dbResponse Object -->{}", dbRequest);
                String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
                        .getAsString();
                LOGGER.debug("GetACallBack operationStatus Object -->{}", dbRequest);
                if (operationStatus.equalsIgnoreCase("FAILURE")) {
                    LOGGER.error(
                            JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
                    throw new ServiceException(Literals.Response.INSERTION_IN_GIVE_A_MISS_CALL_API_FAILED, -1);
                }
                String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
                JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
                if (result.size() < 1) {
                    throw new ServiceException(Literals.Response.INSERTION_IN_GIVE_A_MISS_CALL_API_FAILED, -1);
                }
                long insertStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsLong();
                if (insertStatus < 1) {
                    throw new ServiceException(Literals.Response.INSERTION_IN_GIVE_A_MISS_CALL_API_FAILED, -1);
                }
                reqBody.addProperty("dbInsertId", insertStatus);
                LOGGER.info("Insert status of LMS API --> {}", insertStatus);
                /** DB insertion call - end **/

            } catch (LoginException | RepositoryException e) {
                LOGGER.error("Salesforce LMS API Exception --> {}", e.getMessage());
            }
        }

        LOGGER.info(LogMessageFormat.apiHttpRequest(root.toString()));
        return root.toString();
    }

    @Override
    public String handleAPIResponse(JsonObject reqBody, String response) {
        JsonObject respObj = JsonUtility.parseAsJsonObject.apply(response).getAsJsonObject();
        respObj.addProperty(Literals.CommonApiConstantFE.REF_NO_LEN,
                JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantBE.REF_ID)).getAsString());
        if (hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig().get("enableMissCall").equalsIgnoreCase("true")) {
            try {
                String returnCode = JsonUtility.getIfJsonPrimitive.apply(respObj.get(DBConstants.RETURN_CODE))
                        .getAsString();
                String returnMessage = JsonUtility.getIfJsonPrimitive.apply(respObj.get(DBConstants.RETURN_MESSAGE))
                        .getAsString();
                String formName = JsonUtility.getIfJsonPrimitive.apply(reqBody.get(Literals.CommonApiConstantBE.FORM_NAME))
                        .getAsString();

                String leadId = JsonUtility.getIfJsonPrimitive.apply(respObj.get(Literals.CommonApiConstantBE.LEAD_ID))
                        .getAsString();
                String apiStatus = JsonUtility.getIfJsonPrimitive
                        .apply(respObj.get(Literals.CommonApiConstantBE.API_STATUS)).getAsString();
                String errors = JsonUtility.getIfJsonPrimitive.apply(respObj.get(Literals.CommonApiConstantBE.ERRORS))
                        .getAsString();
                JsonObject data = new JsonObject();
                data.addProperty(DBConstants.Columns.RETURN_CODE, returnCode);
                data.addProperty(DBConstants.Columns.RETURN_MESSAGE, returnMessage);
                data.addProperty(DBConstants.Columns.RESPONSE, response);

                data.addProperty(DBConstants.Columns.LEAD_ID, leadId);
                data.addProperty(DBConstants.Columns.API_STATUS, apiStatus);
                data.addProperty(DBConstants.Columns.ERRORS, errors);
                LOGGER.debug("Update request for  lead push LMS -> {}", data);
                JsonObject cond = new JsonObject();
                cond.addProperty(DBConstants.Columns.ID,
                        JsonUtility.getIfJsonPrimitive.apply(reqBody.get(DBConstants.DB_INSERT_ID)).getAsString());

                JsonObject dbReqObj = DatabaseServiceModel.Builder.builder().setIdentifier(formName).setData(data)
                        .setOperationType(DBConstants.OperationType.UPDATE).setCondition(cond)
                        .setConditionType(DBConstants.ConditionType.AND).build();
                LOGGER.debug("SelesforceLMS  update request Object -->{}", dbReqObj);
                JsonObject jsonObject = hdfcCommonService.executeLambdaAPI(dbReqObj);
                LOGGER.debug("SelesforceLMS  update Response Object -->{}", jsonObject);
                String operationStatus = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.OPERATION_STATUS))
                        .getAsString();
                LOGGER.debug("SelesforceLMS  update Opertation Status -->{}", operationStatus);
                if (operationStatus.equalsIgnoreCase("FAILURE")) {
                    LOGGER.error(
                            JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.ERROR_MESSAGE)).getAsString());
                    throw new ServiceException(Literals.Response.UPDATION_IN_GIVE_A_MISS_CALL_API_FAILED, -1);
                }
                String resultStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(DBConstants.RESULT)).getAsString();
                JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
                if (result.size() < 1) {
                    throw new ServiceException(Literals.Response.UPDATION_IN_GIVE_A_MISS_CALL_API_FAILED, -1);
                }
                int updateStatus = JsonUtility.getIfJsonPrimitive.apply(result.get(0)).getAsInt();
                if (updateStatus < 1) {
                    throw new ServiceException(Literals.Response.UPDATION_IN_GIVE_A_MISS_CALL_API_FAILED, -1);
                }

            } catch (RuntimeException | ServiceException e) {
                LOGGER.error("Salesforce LMS API Update Record Exception --> {}", e.getMessage());
            }
        }
        return respObj.toString();
    }

    @Override
    public Map<String, String> getAPIHeader() throws IOException, ServiceException {
        LoggerService loggerService = loggerServiceHelper.createLoggerService(GetACallBackHandler.class);
        try {
            Map<String, String> headerMap = new HashMap<>();
            headerMap.put(Literals.HTTPConstants.CONTENT_TYPE, Literals.HTTPConstants.APPLICATION_JSON);
            this.configMap = hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig();
            if (Objects.nonNull(this.configMap) && this.configMap.containsKey("authKey")) {
                headerMap.put(Literals.HTTPConstants.X_API_KEY, this.configMap.get("authKey"));
            }

            headerMap.put(Literals.HTTPConstants.AUTHORIZATION,
                    "Bearer  " + authAPIService.getSalesforceLMSAuthToken());
            loggerService.info(LogMessageFormat.apiHttpHeaders(headerMap),true);
            return headerMap;
        } catch (ServiceException | LoginException | RepositoryException e) {
            LOGGER.error("getAPIHeader Exception --> {}", e.getMessage());
            throw new ServiceException("Auth API Exception");
        }
    }

    @Override
    public String getAPIURL(JsonObject reqBody) throws ServiceException {
        this.configMap = hdfcAllSaleforceApiConfigService.getHdfcAllSaleforceApiConfig();
        if (Objects.nonNull(this.configMap) && this.configMap.containsKey("AllSaleforceApiUrl")) {
            String url = this.configMap.get("AllSaleforceApiUrl");
            LOGGER.info(LogMessageFormat.apiHttpURL(url));
            return url;
        }
        throw new ServiceException("API URL not found.");
    }

    public static String getDateStringByTimeZone(String timeZone, String format)
            throws IllegalArgumentException, NullPointerException {
        Objects.requireNonNull(timeZone, "Time Zone cannot be null");
        Objects.requireNonNull(format, "Date format cannot be null");
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat(format);
        dateFormat.setTimeZone(TimeZone.getTimeZone(timeZone));
        return dateFormat.format(date);
    }
}
