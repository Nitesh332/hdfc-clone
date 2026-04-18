package com.housingdevelopmentfinancecorp.core.constants;

public class Literals {
    public static final String CAMPAIGN_MOBILE ="Campaign Mobile";
    public static final String CAMPAIGN_DESKTOP ="Campaign Desktop";
    public static final String CAMPAIGN_DISCOVERY_ADS ="Campaign Discovery Ads";
    public static final String CAMPAIGN_QR_WALKIN ="Campaign QR Walkin";
    public static final String CAMPAIGN_LIVE_CHAT = "Campaign Live Chat";
    public static final String CAMPAIGN_CORPORATE_QR_CODE_ACTIVITY_NRI ="Campaign Corporate QR Code Activity - NRI" ;
    public static final String CAMPAIGN_PAGE ="HDFC Campaign Page" ;
    public static final String HDFC_LAP ="HDFC LAP" ;
    public static final String SINGAPORE_CAMPAIGNS ="Singapore Campaigns" ;
    public static final String UNITEDKINGDOM_CAMPAIGNS = "Unitedkingdom Campaigns";
    public static final String NRIS ="NRIs" ;
    public static final String AGIF_HOME_LOAN_KIT ="AGIF Home Loan Kit" ;
    public static final String RESIDENT_INDIAN_APPLICATION_FORM ="Resident Indian Application Form" ;
    public static final String NON_RESIDENT_INDIAN_APPLICATION_FORM ="Non Resident Indian Application Form" ;
    public static final String LET_US_CALL_YOU_FOR_A_NEW_LOAN ="Let us call you for a new loan" ;
    public static final String LET_US_CALL_YOU_FOR_A_NEW_LOAN_LINKEDIN ="Let us call you for a new loan (linkedin)" ;
    public static final String LET_US_CALL_YOU_FOR_A_NEW_LOAN_TWITTER ="Let us call you for a new loan (twitter)" ;
    public static final String LET_US_CALL_YOU_FOR_A_NEW_LOAN_FACEBOOK ="Let us call you for a new loan (facebook)" ;
    public static final String LET_US_CALL_YOU_FOR_A_NEW_LOAN_YOUTUBE ="Let us call you for a new loan (youtube)" ;
    public static final String LET_US_CALL_YOU_FOR_A_NEW_LOAN_BLOG ="Let us call you for a new loan (Blog)" ;
    public static final String CAMPAIGN_MIDDLE_EAST_NRI ="Campaign Middle East - NRI" ;
    public static final String HDFC_BANK_LEADS ="HDFC Bank Leads" ;
    public static final String COMMON_WEB_2_CLICK_FORM ="Common Web2Click Form" ;
    public static final String HOME_BUYERS_GUIDE="Home Buyers Guide";
    public static final String COMMON_WEB_2_CLICK_FORM_RI ="Common Web2Click Form RI";
    public static final String SERVICE_REQUEST ="Service Request";
    public static final String AUCTION_PROPERTIES ="Auction Properties";

    public static final String ENCRYPTED="*ENC*";
    public interface SmtpModel{
        String STATE = "STATE" ;
        String PRODUCT="PRODUCT";
        String FORM_NAME = "FORM_NAME";
        String FORM_URL = "FORM_URL";
        String NAME = "NAME";
        String EMAIL_ID = "EMAIL_ID";
        String DP_ID = "DP_ID";
        String CLIENT_ID = "CLIENT_ID" ;
        String FOLIO_NO = "FOLIO_NO";
        String MOBILE_NO = "MOBILE_NO";
        String REF_ID = "REF_ID";
        String CONSENT_CONTENT = "CONSENT_CONTENT";
        String REQUEST = "REQUEST";
        String RESPONSE = "RESPONSE";
        String PINCODE = "PINCODE";

        String MAILING_ADDRESS = "MAILING_ADDRESS";
        String NEAREST_OFFICE = "NEAREST_OFFICE";
        String ROAD_NAME = "ROAD_NAME";
        String FLAT_DETAILS = "FLAT_DETAILS";

        String DESIRE_DATE_FROM = "DESIRE_DATE_FROM";
        String DESIRE_DATE_TO = "DESIRE_DATE_TO" ;
        String PROGRAMME_TITLE = "PROGRAMME_TITLE";
        String CURRENT_LOCATION = "CURRENT_LOCATION";
        String PREFERRED_LOCATION = "PREFERRED_LOCATION";
        String EXPERIENCE = "EXPERIENCE" ;
        String CURRENT_ROLE = "CURRENT_ROLE";
        String RESUME = "RESUME";
        String SUBJECT = "SUBJECT";
        String CONTENT = "CONTENT" ;
        String MEMBER_SHIP_NUMBER = "MEMBER_SHIP_NUMBER";
        String AWS_S3_URL="AWS_S3_URL";
        String EMAIL = "EMAIL";
        String APPEARED_FOR_AN_INTERVIEW="APPEARED_FOR_AN_INTERVIEW";
        String SOURCE = "SOURCE";
        String SUB_SOURCE = "SUB_SOURCE";
        String TERM_SOURCE = "TERM_SOURCE";
        String CONTENTS = "CONTENT";
        String AUTO_FILLED = "AUTO_FILLED";
        String CITY = "CITY";
        String TITLE = "TITLE";
        String QUALIFICATION = "QUALIFICATION";
        String REP_ID = "REP_ID";
        String INSTITUTE = "INSTITUTE";
        String UNIVERSITY = "UNIVERSITY";
        String FIELD_STUDY = "FIELD_STUDY";
        String PASSING_YEAR = "PASSING_YEAR";
        String PERCENTAGE = "PERCENTAGE";
        String DOB = "DOB";
        String GENDER = "GENDER";
        String MARITAL_STATUS = "MARITAL_STATUS";
        String COMPANY_NAME = "COMPANY_NAME";
        String DESIGNATION = "DESIGNATION";
        String FROM_YEAR = "FROM_YEAR";
        String FROM_MONTH = "FROM_MONTH";
        String TO_MONTH = "TO_MONTH";
        String TO_YEAR = "TO_YEAR";
        String INDUSTRY = "INDUSTRY";
        String CTC = "CTC";
        String JOB_DESCRIPTION = "JOB_DESCRIPTION";
        String ADDRESS = "ADDRESS";
        String FILE_NAME = "FILE_NAME";
        String EMAIL_ATTACHMENT = "EMAIL_ATTACHMENT";
        String FILE_TYPE = "FILE_TYPE";
        String FILE_BASE64 ="FILE_BASE64" ;

        String LANGUAGE = "LANGUAGE";
        String OTHER_LANGUAGE = "OTHER_LANGUAGE";
        String PRESENT_STATE = "PRESENT_STATE";
        String PRESENT_CITY = "PRESENT_CITY";
        String PERMANENT_ADDRESS = "PERMANENT_ADDRESS";
        String PERMANENT_STATE = "PERMANENT_STATE";
        String PERMANENT_CITY = "PERMANENT_CITY";
        String ALT_MOBILE_NO = "ALT_MOBILE_NO";
        String PREFERRED_STATE = "PREFERRED_STATE";
        String PREFERRED_CITY = "PREFERRED_CITY";

        String RELATIVE_CURRENTLY_WORKING = "RELATIVE_CURRENTLY_WORKING";
        String RELATIVE_NAME = "RELATIVE_NAME";
        String RELATION = "RELATION";
        String RELATIONSHIP = "RELATIONSHIP";
        String LOCATION = "LOCATION";
        String INTERVIEW_PROFILE = "INTERVIEW_PROFILE";
        String INTERVIEW_LOCATION = "INTERVIEW_LOCATION";

        String BUSINESS_SOURCING_CITY="BUSINESS_SOURCING_CITY";
        String SELECT_PRODUCT="SELECT_PRODUCT";
        String JOB_ID = "JOB_ID" ;
        String CURRENT_COMPANY = "CURRENT_COMPANY";
    }

    public interface Handlers{
        String LMS_LEAD_PUSH="lmspushlead";
        String AUTH_API="auth-api";
        String SALESFORCE_SERVICE_REQUEST_API="salesforce";
        String SALESFORCE_AUTH_API = "salesforce-auth-api";
        String INVESTOR_DESK = "investors-desk";
        String ANNUAL_REPORT = "annual-report";
        String INDIVIDUAL_APPLICATION = "individual-application";
        String RECURRING_PLANS = "recurring-plans";
        String TRUST_APPLICATION = "trust-application";
        String INVESTOR_SERVICE = "investor-service" ;
        String APPLY_NOW = "apply-now";
        String CHF_CONTACT_US = "chf-contact-us";
        String DIRECT_SELLING_AGENT = "dsa-on-mail";
        String CAMPAIGN_CAREERS = "campaign-careers";
        String AUCTION_PROPERTY="auctionProperty";
        String GIVE_A_MISS_CALL_DBA="getACallBack";
        String SALESFORCE_LMS_AUTH_API = "salesforce-lms-auth-api";
        String SALESFORCE_API="allSalesForceApi";
        String SEND_SMS_API="send-sms-api";
        String SEND_OTP="send-otp";
        String VALIDATE_OTP="validate-otp";
        String HT_PAREKH_MARG = "ht-parekh-marg";
        String AWS_LAMBDA_API ="aws-lambda-api";
        String ENCRYPT_DATA_HANDLER="encrypt-data";
        String DECRYPT_DATA_HANDLER="decrypt-data";}
    public interface HTTPConstants {
        String STATUS_CODE = "statusCode";
        String RESPONSE = "response";
        String RESPONSE_JSON = "responseJson";
        String REQUEST_JSON = "requestJson";
        String CONTENT_TYPE = "Content-Type";
        String APPLICATION_JSON = "application/json";
        String X_API_KEY = "x-api-key";
        String AUTHORIZATION = "Authorization";
    }

    public interface EncryptDecryptConstants {
        String AES_SHA256 = "aes-sha-256";
        String MD5 = "md5";
        String CIPHER_INSTANCE="AES/ECB/PKCS5Padding";
    }
    public interface AuthTokenAPIConstants{
        String API_USER_ID = "api_userid";
        String API_KEY = "api_password";
        String API_SOURCE = "api_source";

        String ID = "id";
        String USER_KEY = "userPassward";
        String SOURCE = "source";
    }
    public interface CommonApiConstantFE{
        String REF_NO_LEN="refNo";
        String IST="IST";
        String NAME="name";
        String EMAIL_ID="emailId";
        String MOBILENO="mobileNo";
        String CASETYPE="caseType";
        String DOB = "dob";
        String CITY = "city";
        String COUNTRY = "country";
        String REQUEST="request";
        String FORM_URL="formUrl";
        String API_NAME ="apiName";
    }
    public interface CommonApiConstantBE{

        String FORM_NAME="formName";
        String LEAD_NO="LEAD_NO";
        String REF_ID="ref_id";
        String REFERENCE_ID = "referenceId";
        String RECORDTYPEID="RecordTypeId";
        String WEBSITE="Website";
        String Y="Y";
        String NAME = "NAME";
        String LEAD_ID = "id";

        String API_STATUS ="success" ;
        String ERRORS ="errors" ;
    }
    public interface AuctionPropertyFE{
        String CITY="city";
        String PROPERTY_LOCATION="propLocation";
        String VOICECONSENTFLAG="voiceConsentFlag";
        String SMS_CONSENT_FLAG="smsConsentFlag";

        String BUDGET="budget";
        String CREATEDBY="createdBy";

        String COUNTRY_NAME="countryName";
        String REQUEST_NUMBER="requestNumber";
        String PROP_SELECTED="propSelected";

        String SUB_SOURCE="subSource";
        String TERM_SOURCE="termSource";
        String CONSENT_TAKEN_MODE="consentTakenMode";
        String ADDRESS_LINE_INFO1="addresslineInfo1";
        String ADDRESS_LINE_INFO2="addresslineInfo2";


        String FORM_TYPE="formType";
        String CONSENT_CONTENT="consentContent";


        String TITLE="title";

    }
    public interface AuctionPropertyBE{
        String REF_ID="REF_ID";
        String LEAD_NO="LEAD_NO";
        String PINCODE="pincode";
        String FORM_TYPE="formType";
        String HDFC_DASH_SUB_MODE="hdfcDashSubMode";
        String ORIGIN="origin";
        String PRODUCT="product";


        String COUNTRY_NAME="countryName";
        String CUST_NAME="CUST_NAME";
        String CUST_EMAIL="CUST_EMAIL";
        String CUST_MOBILE="CUST_MOBILE";
        String CUST_PRF_CITY="CUST_PRF_CITY";
        String CUST_PRF_PROP_LOCATION="CUST_PRF_PROP_LOCATION";
        String VOICE_CONSENT_FLAG="VOICE_CONSENT_FLAG";
        String VOICE_CONSENT_DT="VOICE_CONSENT_DT";
        String SMS_CONSENT_FLAG="SMS_CONSENT_FLAG";
        String SMS_CONSENT_DT="SMS_CONSENT_DT";
        String WHATSAPP_CONSENT_FLAG="WHATSAPP_CONSENT_FLAG";
        String WHATSAPP_CONSENT_DT="WHATSAPP_CONSENT_DT";
        String RECEIVED_DT="RECEIVED_DT";
        String BUDGET="BUDGET";
        String CREATEDBY="CreatedBy";
        String DDMMYYHHMMSSAA="dd-MMM-yy hh:mm:ss aa";
        String SYSTEM="SYSTEM";
        String FORM_NAME="FORM_NAME";
        String FORM_URL="FORM_URL";

        String STATUS_CODE = "StatusCode";
        String STATUS_DESCRIPTION = "StatusDescription";
    }
    public interface LeadPushFE{

        String RESINO= "resiNo";
        String AGE = "age";
        String RESIDENTTYPE = "residentType";
        String OCCUPATION = "occupation";
        String MONTHLYINCOME = "monthlyIncome";
        String EMPLOYERNAME = "employerName";

        String ADDRESS_LINE_INFO3 = "addresslineInfo3";
        String ADDRESS_LINE_INFO4 = "addresslineInfo4";
        String LOANPURPOSE = "loanPurpose";

        String PROPLOCATION = "propLocation";
        String PROPTYPE = "propType";
        String LOANAMOUNT = "loanAmount";

        String REFERENCETYPE = "referenceType";
        String PRODUCT = "product";
        String URLNAME = "urlName";


        String VISITED_HDFC_SERVICE_CENTRE="visitedHdfcServiceCentre";
        String OFFICES_IN_MIDDLE_EAST="officesInMiddleEast";


        String MOBILEAREACODE="mobileAreaCode";
        String LOAN_TYPE="loanType";
        String LOAN_TERM="loan_term";
        String PASS_CATEGORY="passCategory";

        String CORPORATE_NAME="corporateName";
        String SERVICEBRANCH="serviceBranch";
        String CUST_REMARKS="cust_remarks";




        String RESPONSE="response";

    }
    public interface LeadPushBE{


        String CUST_RETURN_CODE="cust_return_code";
        String CUST_RETURN_MESSAGE="cust_return_message";
        String CUST_RESPONSE="cust_response";
        String CUST_REMARKS="cust_remarks";
        String CUST_SERVICEBRANCH="cust_serviceBranch";
        String CUST_CONTENT_TAKEN_MODE="cust_content_taken_mode";
        String CUST_CORPORATE_NAME="cust_corporate_name";
        String CUST_PASS_CATEGORY="pass_category";
        String CUST_PROPERTY_NAME="cust_propertyName";
        String CUST_LOAN_TERM="cust_term";
        String CUST_LOAN_TYPE="cust_loan_type";
        String CUST_MOBILEAREACODE="mobileAreaCode";
        String CUST_COUNTRY_CODE="cust_country_code";
        String CUST_OFFICES_IN_MIDDLE_EAST="cust_offices_in_middle_east";
        String CUST_VISITED_HDFC_SERVICE_CENTRE="cust_visited_hdfc_service_centre";

        String CUST_TITLE="cust_title";
        String CUST_NAME="cust_name";
        String CUST_MOBILE="cust_mobile";
        String CUST_RESI_NO="cust_resi_no";
        String CUST_EMAIL_ID="cust_email";
        String CUST_DOB="cust_dob";
        String CUST_AGE="cust_age";
        String CUST_RESIDENTTYPE="cust_residenttype";
        String CUST_OCCUPATION="cust_occupation";
        String CUST_MONTHLY_INCOME="cust_monthly_income";
        String CUST_EMPLOYERNAME="cust_employername";
        String CUST_ADDR_INFO_INFO1="cust_addr_info1";
        String CUST_ADDR_INFO_INFO2="cust_addr_info2";
        String CUST_ADDR_INFO_INFO3="cust_addr_info3";
        String CUST_ADDR_INFO_INFO4="cust_addr_info4";
       String WHATSAPP_FLAG = "whatsapp_consent_flag";
        String CUST_CITY="cust_city";
        String CUST_LOAN_PURPOSE="cust_loan_purpose";
        String CUST_PROP_SELECTED="cust_prop_selected";
        String CUST_PROPLOCATION="cust_proplocation";
        String CUST_PROPTYPE="cust_proptype";
        String CUST_LOANAMT="cust_loanamt";
        String CUST_SOURCE="cust_source";
        String CUST_SUB_SOURCE="cust_sub_source";
        String CUST_TERM_SOURCE="cust_term_source";
        String CUST_REF_TYPE="cust_ref_type";
        String CUST_COUNTRY="cust_country";
        String CUST_PRODUCT="cust_product";
        String URL_NAME="url_name";
        String CUST_PINCODE="cust_pincode";
        String VOICE_CONSENT_DT="voice_consent_dt";
        String SMS_CONSENT_DT="sms_consent_dt";
        String WHATSAPP_CONSENT_DT="whatsapp_consent_dt";
        String CONSENT_TAKEN_MODE = "consent_taken_mode";
        String REF_ID = "ref_id";
        String WHATSAPP_CONSENT_FLAG="WHATSAPP_CONSENT_FLAG";
        String SMS_CONSENT_FLAG="SMS_CONSENT_FLAG";
        String VOICE_CONSENT_FLAG="VOICE_CONSENT_FLAG";
        String SMS_FLAG="sms_consent_flag";
        String VOICE_FLAG="voice_consent_flag";

    }
    public interface SalesforceServiceRequestFE{
        String HDFC_DASH_CASE_TYPE="hdfcDashCaseType";
        String HDFC_DASH_CATEGORY="hdfcDashCategory";
        String HDFC_DASH_SUB_CATEGORY="hdfcDashSubCategory";
        String DESCRIPTION="description";
        String HDFC_DASH_FILE_NUMBER_TEXT="hdfcDashFileNumberText";
        String ORIGIN="origin";
        String HDFCDASHSUBMODE="hdfcDashSubMode";
        String STATUS="status";
        String QUERY="query";
        String QUERYRECORDTYPEID="queryRecordTypeId";

        String REQUESTRECORDTYPEID="requestRecordTypeId";

        String SUBJECT_API_FAIL="subjectApiFail";
        String CC_API_FAIL="ccApiFail";
        String STATUS_DESCRIPTION="statusDescription";

        String TYPE_OF_INQUIRY = "typeOfInquiry";
    }
    public interface SalesforceServiceRequestBE{

        String CONTENT_TAKEN_MODE="contentTakenMode";
        String EMAIL_SUBJECT_IF_API_FAIL="emailSubjectIfApiFail";
        String CC_IF_API_FAIL="ccIfApiFail";
        String STATUS_DESCRIPTION="statusDescription";
        String HDFC_DASH_CASE_TYPE_C="HDFC_DASH_Case_Type__c";
        String HDFC_DASH_CATEGORY_C="HDFC_DASH_Category__c";
        String HDFC_DASH_SUB_CATEGORY_C="HDFC_DASH_Sub_Category__c";
        String DESCRIPTION="Description";
        String HDFC_DASH_FILE_NUMBERTEXT_C="HDFC_DASH_File_NumberText__c";
        String ORIGIN="Origin";
        String HDFC_DASH_MODE_C="HDFC_DASH_Mode__c";
        String HDFC_DASH_SUB_MODE_C="HDFC_DASH_Sub_mode__c";
        String SUBJECT="Subject";
        String STATUS="Status";
        String WEB="web";
        String RECORD_TYPE_ID="RecordTypeId";
        String QUERIES_WEBSITE="Queries Website";
        String REPAYMENT_PREPAYMENT="Repayment & Prepayment";
        String NEW="New";
        String REF_ID="refId";
        String QUERY = "QUERY";
        String SOURCE = "SOURCE";
        String SUB_SOURCE = "SUB_SOURCE";
        String TERM_SOURCE ="TERM_SOURCE" ;
        String TYPE_OF_INQUIRY = "TYPE_OF_INQUIRY";
        String VOICE_CONSENT_DT = "VOICE_CONSENT_DT";
        String SMS_CONSENT_DT = "SMS_CONSENT_DT";
        String WHATSAPP_CONSENT_DT = "WHATSAPP_CONSENT_DT";
    }
    public interface SalesforceLMSFE{
        String SALUTATION="salutation";
        String FIRSTNAME="firstName";
        String MIDDLENAME="middleName";
        String LASTNAME="lastName";
        String CITYOFCONTACT="CityOfContact";
        String LMSLEADSOURCE="lmsLeadSource";
        String LMSLEADSUBSOURCE="lmsLeadSubSource";
        String LMSTERMSOURCETEXT="lmsTermSourceText";
        String LMSREFTYPE="lmsRefType";
        String HDFC_DASH_MONTHLY_OBLIGATION_C="HDFC_DASH_Monthly_Obligation__c";
        String WHATSAPP_CONSENT_FLAG="whatsappConsentFlag";

        String VOICECONSENT="voiceConsent";

        String MARITALSTATUS="MaritalStatus";
        String GENDER="gender";
        String PRIMARYEMAIL="primaryEmail";
        String PRIMARYMOBILE="primaryMobile";
        String MOBILENO2="mobileNo2";
        String EMAIL2="email2";
        String EMAIL3="email3";
        String PANCARD="panCard";
        String PASSPORT="passport";

        String LOANAMOUNT="loanAmount";
        String PROPERTYTYPES="propertyTypes";
        String LOANTERM="loanTerm";
        String LOANELIGIBILITY="loanEligibility";
        String LAST3YRITR="last3yrITR";
        String PROPERTYCOST="propertyCost";
        String PROPCODE="profCode";
        String SALARYDEDUCTION="salaryDeduction";
        String SALARYMODE="salaryMode";
        String CUSTREMARKS="custRemarks";
        String USERTYPE="userType";
        String ONLINEMKTGFLAG="onlineMktgFlag";
        String EMPLOYMENTTYPE="employmentType";
        String RESIDENTTYPE="residentType";
        String EMPLOYER_NAME="employerName";
        String TOTALINCOME="totalIncome";
        String SUBVENTIONAMOUNT="subVentionAmount";
        String LOANPURPOSE="loanPurpose";
        String GROUPPRODUCT="groupProduct";
        String PRODUCTFAMILY="productFamily";
        String IMS_CALLING_FLAG="lmsCallingFlag";
        String LMSORIGINBRANCH="lmsOriginBranch";
        String OWNCONTRIBUTION="ownContribution";
        String AADHARNO="aadharNo";
        String APPLICANTOTHERINCOME="applicantOtherIncome";
        String APPLICATIONINCOME="applicationIncome";

        String EXISTINGFILENO="existingFileNo";
        String COUNTRYCODE="countryCode";
        String CUSTOMERAREA="customerArea";
        String MONTHLYOBLIGATION="monthlyObligation";
        String PROJECTNAME="projectName";
        String AGE="age";
        String REF_TYPE="refType";
        String HDFC_DASH_MODE="hdfcDashMode";
        String ACODE_OFFICE="acodeOffice";
        String RETURN_CODE="returnCode";
        String RETURN_MESSAGE="returnMessage";


        String WHATSAPP_CONSENT="whatsappConsent";
    }
    public interface SalesforceLMSBE{
        String OTP_VERIFY="otpVerify";
        String ENABLE="enable";
        String OTP_VALUE="otpValue";
        String RETURN_MESSAGE="returnMessage";
        String RETURN_CODE="returnCode";
        String ACODE_OFFICE="acodeOffice";
        String CONTENT_TAKEN_MODE="contentTakenMode";

        String SALUTATION="Salutation";
        String FIRSTNAME="FirstName";
        String MIDDLENAME="MiddleName";
        String LASTNAME="LastName";
        String HDFC_DASH_CITY_OF_CONTACT_C="HDFC_DASH_City_of_Contact__c";
        String HDFC_DASH_LMSLEADSOURCE_C="HDFC_DASH_LMSLeadSource__c";
        String HDFC_DASH_LMSLEADSUBSOURCE_C="HDFC_DASH_LMSLeadSubSource__c";
        String HDFC_DASH_LMSTERMSOURCE_TEXT_C="HDFC_DASH_LMSTermSource_Text__c";
        String HDFC_DASH_LMSREFID_C="HDFC_DASH_LMSRefID__c";
        String HDFC_DASH_LMSREFTYPE_C="HDFC_DASH_LMSRefType__c";
        String HDFC_DASH_WHATSAPP_CONSENT_C="HDFC_DASH_WhatsApp_Consent__c";
        String HDFC_DASH_SMS_CONSENT_C="HDFC_DASH_SMS_Consent__c";
        String HDFC_DASH_VOICE_CONSENT_C="HDFC_DASH_Voice_Consent__c";
        String HDFC_DASH_SMS_CONSENT_DATE_C="HDFC_DASH_SMS_Consent_Date__c";
        String HDFC_DASH_VOICE_CONSENT_DATE_C="HDFC_DASH_Voice_Consent_Date__c";
        String HDFC_DASH_WHATSAPP_CONSENT_DATE_C="HDFC_DASH_WhatsApp_Consent_Date__c";
        String HDFC_DASH_CONSENT_CONTENT_C="HDFC_DASH_Consent_Content__c";
        String HDFC_DASH_MARITAL_STATUS_C="HDFC_DASH_Marital_Status__c";
        String HDFC_DASH_DATE_OF_BIRTH_C="HDFC_DASH_Date_Of_Birth__c";
        String HDFC_DASH_GENDER_C="HDFC_DASH_Gender__c";
        String HDFC_DASH_PRIMARY_EMAIL_C="HDFC_DASH_Primary_email__c";
        String HDFC_DASH_PRIMARY_MOBILE_C="HDFC_DASH_Primary_Mobile__c";
        String EMAIL="Email";
        String MOBILEPHONE="MobilePhone";
        String HDFC_DASH_MOBILE_2_C="HDFC_DASH_Mobile_2__c";
        String HDFC_DASH_EMAIL_2_C="HDFC_DASH_Email_2__c";
        String HDFC_DASH_EMAIL_3_C="HDFC_DASH_Email_3__c";
        String HDFC_DASH_PAN_C="HDFC_DASH_PAN__c";
        String HDFC_DASH_PASSPORT_C="HDFC_DASH_Passport__c";
        String HDFC_DASH_CITY_C="HDFC_DASH_City__c";
        String POSTALCODE="PostalCode";
        String HDFC_DASH_LOAN_AMOUNT_C="HDFC_DASH_Loan_Amount__c";
        String HDFC_DASH_PROPERTY_TYPES_C="HDFC_DASH_property_types__c";
        String HDFC_DASH_LOAN_TERM_C="HDFC_DASH_loan_term__c";
        String HDFC_DASH_LOAN_ELIGIBILITY_C="HDFC_DASH_Loan_Eligibility__c";
        String HDFC_DASH_LAST_3YR_ITR_C="HDFC_DASH_Last_3yr_ITR__c";
        String HDFC_DASH_PROPERTY_COST_C="HDFC_DASH_property_cost__c";
        String HDFC_DASH_PROF_CODE_C="HDFC_DASH_PROF_CODE__c";
        String HDFC_DASH_SALARY_DEDUCTION_C="HDFC_DASH_SALARY_DEDUCTION__c";
        String HDFC_DASH_SALARY_MODE_C="HDFC_DASH_SALARY_MODE__c";
        String HDFC_DASH_CUST_REMARKS_C="HDFC_DASH_cust_remarks__c";
        String HDFC_DASH_USER_TYPE_C="HDFC_DASH_User_Type__c";
        String ONLINE_MKTG_FLAG_C="ONLINE_MKTG_FLAG__c";
        String EMPLOYMENT_TYPE_C="EMPLOYMENT_TYPE__c";
        String HDFC_DASH_RESIDENT_TYPE_C="HDFC_DASH_Resident_Type__c";
        String EMPLOYER_NAME_C="EMPLOYER_NAME__c";
        String TOTAL_INCOME_C="TOTAL_INCOME__c";
        String HDFC_DASH_SUBVENTION_AMOUNT_C="HDFC_DASH_Subvention_Amount__c";
        String LOAN_PURPOSE_C="LOAN_PURPOSE__c";
        String HDFC_DASH_COUNTRY_C="HDFC_DASH_Country__c";
        String HDFC_DASH_GROUP_PRODUCT_C="HDFC_DASH_Group_Product__c";
        String HDFC_DASH_PRODUCT_FAMILY_C="HDFC_DASH_Product_Family__c";
        String HDFC_DASH_LMS_CALLING_FLAG_C="HDFC_DASH_LMS_Calling_Flag__c";
        String HDFC_DASH_LMS_ORIGIN_BRANCH_C="HDFC_DASH_LMS_Origin_Branch__c";
        String OWN_CONTRIBUTION_C="OWN_CONTRIBUTION__c";
        String AADHAR_NO_C="AADHAR_NO__c";
        String HDFC_DASH_APPLICANT_OTHER_INCOME_C="HDFC_DASH_Applicant_Other_Income__c";
        String HDFC_DASH_APPLICATION_INCOME_C="HDFC_DASH_Application_Income__c";
        String PROPERTY_SELECTED_C="PROPERTY_SELECTED__c";
        String HDFC_DASH_EXISTING_FILE_NO_C="HDFC_DASH_EXISTING_FILE_NO__c";
        String HDFC_DASH_COUNTRY_CODE_C="HDFC_DASH_Country_Code__c";
        String CUSTOMER_AREA ="Customer_area";
        String HDFC_DASH_MONTHLY_OBLIGATION_C="HDFC_DASH_Monthly_Obligation__c";
        String HDFC_DASH_PROJECT_NAME_C="HDFC_DASH_project_name__c";
        String HDFC_DASH_CUSTOMER_AGE_C="HDFC_DASH_Customer_Age__c";
    }

    public interface ValidationRegexConstats {
        String EMAIL = "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$";
        String NAME = "^[a-zA-Z0-9_ ]+$";
        String ALFHANUMERIC = "[a-zA-Z0-9\\s!@#$%?,._&=\\-+\\(\\)\\/]+";
        String MOBILE_NO = "^(\\+)?[0]?[456789]\\d{9,12}$";
        String NRI_MOBILE_NO = "^[0-9]{6,15}$";
        String PINCODE = "^[0-9]\\d{5}$";

        String KEY = "Key : ";
        String NOT_EMPTY = " not empty.";

    }

    public static final String SERVICE_NAME = "serviceName";
    public static final String EMPTY_STRING = "";
    public interface AWSIdentifier {

    }

    public interface RefConstants {
        String LMS = "100";
        String SF = "200";
        String SFA = "300";
        String AP = "400";
        String ANNUAL_REPORT = "501";
        String APPLY_NOW = "502";
        String CAMPAIGN_CAREERS = "503";
        String CHF = "504";
        String DSA = "505";
        String HT_PAREKH = "506";
        String INDIVIDUAL_APPLICATION = "507";
        String INVESTOR_DESK = "508";
        String INVESTOR_SERVICE = "509";
        String RECURRING_PLANS = "510";
        String TRUST_APPLICATION = "511";



    }
    public interface ConditionType {
        String AND = "AND";
        String OR = "OR";
    }

    public interface SmtpConstants {
        String CONTACT_NO="contactNo";

        String FORM_NAME = "formName";
        String NAME = "name";
        String EMAIL = "email";
        String DP_ID = "dpId";
        String CLIENT_ID = "clientId";
        String FOLIO_NO = "folioNo";
        String TELEPHONE_NO = "telephoneNo";

        String DECLARATION = "declaration";
        String MAILING_ADDRESS = "mailingAddress";
        String PHONE_NO = "phoneNo";
        String EMAIL_ID = "emailId";
        String NEAREST_OFFICE = "nearestOffice";
        String SUBJECT = "subject";
        String CONTENTS = "contents";
        String CLIENT_ID_FOLIO_NO = "clientIdFolioNo";
        String CONTACT_NUMBER = "contactNumber";
        String WRITE_QUERY = "writeQuery";
        String FLAT_NO_BLDG_NAME = "flatNoBldgName";
        String ROAD_NAME = "roadNoName";
        String CITY_NAME = "cityName";
        String AUTO_FILLED = "autoFilled";
        String STATE_NAME = "stateName";
        String MEMBER_SHIP_NUMBER = "membershipNumber";
        String BUSINESS_SOURCING_CITY = "businessSourcingCity";
        String SELECT_PRODUCT = "selectProduct";
        String TITLE = "title";
        String DOB = "dob";
        String GENDER = "gender";
        String MARITAL_STATUS = "maritalStatus";
        String LANGUAGE = "language";
        String OTHER_LANGUAGE = "otherLanguage";
        String PRESENT_STATE = "presentState";
        String PRESENT_CITY = "presentCity";
        String PERMANENTS_ADDRESS = "permanentAddress";
        String PERMANENT_STATE = "permanentState";
        String PERMANENT_CITY = "permanentCity";
        String ALT_MOBILE_NO = "altMobileNo";
        String QUALIFICATION = "qualification";
        String FIELD_STUDY = "fieldStudy";
        String INSTITUTE = "institute";
        String UNIVERSITY = "university";
        String PERCENTAGE = "percentage";
        String PASSING_YEAR = "passingYear";
        String COMPANY_NAME = "companyName";
        String DESIGNATION = "designation";
        String FROM_MONTH = "fromMonth";
        String TO_MONTH = "toMonth";
        String FROM_YEAR = "fromYear";
        String TO_YEAR = "toYear";
        String INDUSTRY = "industry";
        String CTC = "ctc";
        String JOB_DESC = "jobDesc";
        String PREFERRED_STATE = "preferredState";
        String PREFERRED_CITY = "preferredCity";
        String RELATIVE_CURRENTLY_WORKING = "relativeCurrentlyWorking";
        String RELATIVE_NAME = "relativeName";
        String RELATIONSHIP = "relationship";
        String LOCATION = "location";

        String APPEARED_FOR_AN_INTERVIEW = "appearedForAnInterview";
        String INTERVIEW_PROFILE = "interviewProfile";
        String FILE_TYPE = "fileType";
        String INTERVIEW_LOCATION = "interviewLocation";
        String FILE_NAME = "fileName";
        String EMAIL_ATTACHMENT = "emailAttachment";
        String REF_ID = "repId";
        String ACADEMICS = "academics";
        String WORK_EXP = "workExp";
        String CURRENT_COMPANY = "currentCompany";
        String SEND_EMAIL_APPLY_NOW_EMAIL_IDS = "sendEmailApplyNowtoEmailIDs";
        String SEND_EMAIL_APPLY_NOW_SUBJECT = "sendEmailApplyNowSubject";
        String SEND_EMAIL_APPLY_NOW_CC_EMAIL_IDS = "sendEmailApplyNowCCEmailIDs";
        String SEND_EMAIL_APPLY_NOW_BCC_EMAIL_IDS = "sendEmailApplyNowBCCEmailIDs";
        String SEND_EMAIL_APPLY_NOW_DECLARATIONS = "sendEmailApplyNowDeclarations";
        String ARRAY_STRING = "ARRAY_STRING";
        String CURRENT_LOCATION = "currentLocation";
        String PREFERRED_LOCATION = "preferredLocation";
        String AGE = "age";
        String EXPERIENCE = "experience";
        String CURRENT_ROLE = "currentRole";
        String SEND_EMAIL_CAREERSAT_HDFC_DECLARATION = "sendEmailCareersatHDFCDeclarations";
        String PDF_FILE_URL = "pdfFileUrl";
        String SEND_EMAIL_CAREERSAT_HDFC_TO_EMAIL_IDS = "sendEmailCareersatHDFCtoEmailIDs";
        String SEND_EMAIL_CAREERSAT_HDFC_SUBJECT = "sendEmailCareersatHDFCSubject";
        String SEND_EMAIL_CAREERSAT_HDFC_CC_EMAIL_IDS = "sendEmailCareersatHDFCCCEmailIDs";
        String SEND_EMAIL_CAREERSAT_HDFC_BCC_EMAIL_IDS = "sendEmailCareersatHDFCBCCEmailIDs";
        String ADDRESS = "address";
        String PROGRAMME_TYPE = "programmeType";
        String APPROX_PROGRAMME_DAYS = "approxProgrammeDays";
        String APPROX_NUMBER_OF_PARTICIPANTS = "approxNumberOfParticipants";
        String TYPES_OF_ROOMS_REQUIRED = "typesOfRoomsRequired";
        String DESIRE_DATE_FROM = "desireDateFrom";
        String DESIRE_DATE_TO = "desireDateTo";
        String APPROX_NUMBER_OF_ROOMS_REQUIRED = "approxNumberOfRoomsRequired";
        String PROGRAMME_LITTLE_PROGRAMME_PURPOSE = "programmeTitleProgrammePurpose";
        String COORDINATOR_NAME = "coordinatorName";
        String COORDINATOR_DEPARTMENT = "coordinatorDepartment";
        String COORDINATOR_DESIGNATION = "coordinatorDesignation";
        String COORDINATOR_EMAIL_ID = "coordinatorEmailId";
        String COORDINATOR_LAND_LINE_NUMBER = "coordinatorLandlineNumber";
        String COORDINATOR_MOBILE_NUMBER = "coordinatorMobileNumber";
        String RESIDENTIAL = "residential";
        String SEND_EMAIL_HDFC_DIRECT_SELLING_AGENT_DECLARTIONS = "sendEmailHDFCDirectSellingAgentDeclarations";
        String PERMANENT_ADDRESS = "permanentAddress" ;
        String JOB_ID = "jobId" ;
    }
    public interface OTPServiceConstants{
        String OTP = "otp";
        String OTP_COUNT ="otp_count";
        String MOBILE_NUMBER = "mobile_number";
        String FORM_TYPE = "form_type";
        String REFERENCE_ID = "reference_id";
        String MODIFIED_ON = "modified_on";
        String IS_OTP_VERIFIED = "is_otp_verified";
        String OTP_EXPIRED_ON = "otp_expired_on";
        String CREATED_ON = "created_on";
        String OBJECT ="OBJECT";
        String RETURN_MESSAGE= "ReturnMsg";
        String MOBILENUMBER="mobileNumber";
        String MESSAGE = "message";
        String REQUEST_NUMBER = "requestNumber";
        String MOBILE_NO = "mobileNo";
        String FORM_NAME = "form_name";
        String FAILURE = "failure";
        String ISOTPVERIFIED = "isOtpVerified";
        String IN_VALID_ATTEMPT = "inValidAttempt";
        String CREATEDON = "createdOn";
        String REQUEST_JSON = "requestJson";
        String STATUS = "status";
        String SUCCESS = "success";
        String INVALID_ATTEMPT = "invalid_attempt";
        String COUNTRY_CODE = "countryCode";

    }
    public interface RequestValidateServiceImpl{

        String FORM_KEYS="formKeys";
        String IS_REQUIRED="isRequired";
        String IS_REGEX="isRegex";
        String HIDDEN_KEYS="hiddenKeys";
        String DB_NAME="dbName";
        String KEY_NAME="keyName";
        String IS_ENCRYPT="isEncrypt";
        String OPTIONAL_KEYS="optionalKeys";
    }
    public interface Response{
        String ENCRYPTED_API_RESPONSE="Encrypted API Response --> {}";
        String GET_DATA_VALUE="getDataValue: {}";
        String INSERTION_IN_LMS_API_FAILED="Insertion in lms API failed";
        String UPDATION_IN_LMS_API_FAILED="Updation in lms API failed";
        String UPDATION_IN_SALESFORCE_API_FAILED="Updation in salesforce LMS API failed";
        String INSERTION_IN_SALESFORCE_API_FAILED="Insertion in salesforce LMS API failed";
        String VERIFY_OTP_HANDLER_CHECK_EXISTING_OTP_RECORD_QUERY="Verify OTP HandlerCheck existing otp record query -->{}";
        String INSERTION_IN_ANNUAL_REPORT_API_FAILED="Insertion in Annual Report API failed";
        String  INSERTION_IN_WORK_EXPERIENCE_API_FAILED="Insertion in Work Experience table failed";
        String INSERTION_IN_APPLY_NOW_API_FAILED="Insertion in Apply now table failed";
        String INSERTION_IN_CHF_CONTACT_US_API_FAILED="Insertion in CHF Contact Us API failed";
        String INSERTION_IN_INDIVIDUAL_APPLICATION_API_FAILED="Insertion in Individual Application API failed";
        String INSERTION_IN_INVESTOR_SERVICE_API_FAILED="Insertion in Investor Service API failed";

        String INSERTION_IN_TRUST_APPLICATION_API_FAILED="Insertion in Trust Application API failed";

        String INSERTION_IN_RECURRING_PLANS_API_FAILED="Insertion in Recurring Plans API failed";
        String INSERTION_IN_SERVICE_SERVICE_REQUEST_API_FAILED="Insertion in salesforce service request API failed";
        String UPDATION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED="Updation in salesforce service request API failed";
        String END_HTTP_CALL_SMTP_TIME="End HTTP Call SMTP  Time : {}";
        String TEXT_HTML_CHARSET="text/html; charset=utf-8";
        String SPAN="</span></p>";
        String START_HTTP_CALL_SMTP_TIME="Start HTTP Call SMTP  Time : {}";
        String URL_LOC="<url><loc>";
        String LOC="</loc>";
        String TAMPLATE_STRING="Template String : {}";
        String INSERTION_IN_AUCTION_PROPERTY_API_FAILED = "Insertion in auction property API failed";
        String UPDATION_IN_AUCTION_PROPERTY_API_FAILED = "Updation in auction property API failed";
        String INSERTION_IN_SALESFORCE_SERVICE_REQUEST_API_FAILED = "Insertion in salesforce service request API failed";
        String INSERTION_IN_CAMPAIGN_CAREER_API_FAILED = "Insertion in Campaign Career API failed";
        String INSERTION_IN_DSA_API_FAILED = "Insertion in DSA API failed";
        String INSERTION_IN_HT_PAREKH_API_FAILED = "Insertion in HT Parekh API failed";
        String AUTHORIZATION_TOKEN_API_FAILED = "Authorization token API failed";
        String INVESTOR_DESK_SMTP_REQUEST_OBJECT = "Investor Desk SMTP Request Object -->{}";
        String INSERTION_IN_INVESTOR_DESK_API_FAILED = "Insertion in Investor Desk API failed";
        String UPDATION_IN_GIVE_A_MISS_CALL_API_FAILED="Updation in Give A Miss Call API failed";
        String INSERTION_IN_GIVE_A_MISS_CALL_API_FAILED="Insertion in salesforce LMS API failed";

    }
    public interface Query{
        String SELECT_FORM="select * from ";
        String WHERE_FORM_NAME=" WHERE FORM_NAME='";
        String AND_CREATED_ON="' And CREATED_ON >= '";

        String INTERVAL="' - INTERVAL ";
        String MINUTE=" MINUTE;";

        String MAIL_TEMPLATE_ULR="/content/housingdevelopmentfinancecorp/mail-template/";

    }

}

