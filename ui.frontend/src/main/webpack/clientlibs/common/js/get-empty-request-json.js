// export default GetEmptyRequestJson = function () {
  var getEmptyRequestJson = {};


  var lmsRequest  = {
      "type": "insert_user_details", // AEM API OPTION
      "id": "", // ?
      "apiName": "lmspushlead",//
      "name": "", // cust_name = Full Name
      "email": "", // cust_email = Email Id
      "mobileNo": "", // cust_mobile = Mobile Number *
      "cityName": "", // cust_city =  
      "web_source": "", // ?
      "subSource": "",
      "termSource": "",
      "leadData": "",
      "lmsStatus": "",
      "lmsResponse": "",
      "campaignSRNo": "",
      "applRefNo": "",
      "residentType": "RI", // ?
      "countryCode": "+91", // Country Code
      "countryName": "India", // cust_country = Country
      "templateId": "",
      "otpValue": "",
      "requestNumber": 1,
      // "refno_lan": "453",
      "whatsapp_consent": "Y", // 
      "reference_our_offices_in_middle_east": "", // our_offices_in_middle_east = 
      "referenceAreaCode": "", // cust_areacode_mobile = Area Code Of Mobile
      "referenceLoanProduct": "",
      "referenceTNC": "",
      "referenceCustomerId": "",
      "stateName": "",
      "efTab": "",
      "api_status": "",
      "lead_no": "",
      "lead_branch": "",
      "lead_status": "",
      "leadid_list": "",
      "error_msg": "",
      "drishti": "",
      "loan_amount": "",
      "loan_acc_no": "",
      "purpose": "", // Type of Rooms Required
      "women_applicant": "",
      "loan_type": "",
      "loan_tenure": "", // Approx Programme Days
      "interest_rate": "",
      "emi": "",
      "occupation": "",
      "propertyName": "", // cust_proplocation = Location Of Property 
      "prop_selected": "", // Auto Filled
      "leadSourceName": "INTERNET", // cust_source = INTERNET
      "cust_sub_source": "HDFC_SITE", // cust_sub_source = HDFC_SITE
      "cust_term_source": "WEB CLICK2CALL",// cust_term_source = WEB CLICK2CALL,
      "cust_product": "LOAN", // LOAN
      "cust_pincode": "", // cust_pincode = 400097 , Approx Number Of Rooms Required: 1 to 22
      "cust_ref_type": "HDFC_SITE", // cust_ref_type = HDFC_SITE
      "voice_consent_flag": "Y", // Y
      // "voice_consent_dt": "22-Dec-22",
      "sms_consent_flag": "Y", // Y
      // "sms_consent_dt": "22-Dec-22",
      "whatsapp_consent_flag": "Y", // Y
      // "whatsapp_consent_dt": "22-Dec-22",
      "consent_taken_mode": "WEBSITE", // consent_taken_mode = WEBSITE
      // "source_lead_generated_dt": "22-Dec-22 03:17:22 PM",
      "cust_loan_purpose": "Loan", // cust_loan_purpose = Loan - ?
      // "cust_loan_purpose": "NEW", // cust_loan_purpose = Loan - ?
      "cust_addln_info1": "default", // cust_addln_info1 =  default
      "cust_addln_info2": "DESKTOP-MENU", // cust_addln_info2 = DESKTOP-MENU
      "cust_addln_info3": "",
      "cust_addln_info4": "",
      "success_or_failure": "",
      "pincode": "",
      "company-name": "",
      "company-address": "",
      "programme-type": "",
      "occupation": "", // Approx Total Number Of Participants 
      "programme-type": "",
      "desire-date-from": "",
      "desire-date-to": "",
      "programme-title": "",
      "coordinator-name": "",
      "coordinator-department": "",
      "coordinator-destination": "",
      "coordinator-email-id": "",
      "coordinator-mobile-no": "",
      "coordinator-landline-no": "",
      "cust_isd_code": "", // cust_isd_code = 
      "cust_remarks": "", // CUST_REMARKS = 
      // Service Request(Write to us - Salesforce)
      "hdfc_dash_case_type_c": "", // subject , Company Name
      "hdfc_dash_category_c": "", // DP ID No. , Mailing Address, Desire Date From
      "hdfc_dash_sub_category__c": "", // Client ID No. ,  Nearest office, Desire Date To
      "description": "", // Folio No. , Road No./Name, Programme Type
      "hdfc_dash_file_numbertext_c": "", // Flat No & Bldg. Name , Programme Title / Programme Purpose
      "origin": "Web",
      // "hdfc_dash_mode_c": "Website",  // Coordinator's Mobile Number
      "hdfc_dash_mode_c": "API",  // Coordinator's Mobile Number
      "hdfc_dash_sub_mode_c": "Queries Website", // Coordinator's Landline Number
      "subject": "", // Coordinator's Email id
      "status": "",
      // "recordtypeid": "",
      "address": "", // Contents
      "reporting_branch": "", // Coordinator's Name
      "deposit_no": "", // Coordinators Department
      "existing-customer" : "" // Coordinator's Designation
  }
  
  getEmptyRequestJson.lms = function () {
    return JSON.parse(JSON.stringify(lmsRequest));
  };
  // }
  export default getEmptyRequestJson
  
  // HOME BUYERS Form = "HOME BUYERS GUIDE"
  // Click to Call Form (Instant Call back) = WEB CLICK2CALL
  // Plan Your Home Form = WEBSITE FIND A LOAN
  // Exit Popup Form = WEBSITE EXIT / IFRAME_BROWSER_FORM
  // EMI QUOTE Form = EMI QUOTE
  // Service Request Form (Write to Us) = "WRITE TO US"
  // AGIF Home Loan Kit Form = "AGIFARMY"
  // Resident Indian Application Form = "APPLICATION RI"
  // Non Resident Indian Application Form = "APPLICATION NRI"
  // Let us call you for a new home loan Form = "LET US CALL"
  // Let us call you for a new loan Twitter Form = "TWITTER PAID LEADS"
  // Let us call you for a new loan (Facebook) Form = "FACEBOOK PAID LEADS"
  // Let us call you for a new loan youtube Form = "YOUTUBE PAID LEADS"
  // Maxvantage = "MAXVANTAGE"