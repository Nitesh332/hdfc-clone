var ACADEMICS = "academics";
var ADDRESS = "address";
var ADDRESSLINEINFO1 = "addresslineInfo1";
var ADDRESSLINEINFO2 = "addresslineInfo2";
var ADDRESSLINEINFO3 = "addresslineInfo3";
var ADDRESSLINEINFO4 = "addresslineInfo4";
var AGE = "age";
var ALTMOBILENO = "altMobileNo";
var APINAME = "apiName";
var APPEAREDFORANINTERVIEW = "appearedForAnInterview";
var APPROXNUMBEROFPARTICIPANTS = "approxNumberOfParticipants";
var APPROXNUMBEROFROOMSREQUIRED = "approxNumberOfRoomsRequired";
var APPROXPROGRAMMEDAYS = "approxProgrammeDays";
var AUTOFILLED = "autoFilled";
var BUDGET = "budget";
var BUSINESSSOURCINGCITY = "businessSourcingCity";
var CITY = "city";
var CITYNAME = "cityName";
var CLIENTID = "clientId";
var CLIENTIDFOLIONO = "clientIdFolioNo";
var COMPANYNAME = "companyName";
var CONSENTCONTENT = "consentContent";
var CONSENTTAKENMODE = "consentTakenMode";
var CONTACTNO = "contactNo";
var CONTACTNUMBER = "contactNumber";
var CONTENTS = "contents";
var COORDINATORDEPARTMENT = "coordinatorDepartment";
var COORDINATORDESIGNATION = "coordinatorDesignation";
var COORDINATOREMAILID = "coordinatorEmailId";
var COORDINATORLANDLINENUMBER = "coordinatorLandlineNumber";
var COORDINATORMOBILENUMBER = "coordinatorMobileNumber";
var COORDINATORNAME = "coordinatorName";
var CORPORATENAME = "corporateName";
var COUNTRY = "country";
var COUNTRYCODE = "countryCode";
var COUNTRYCODEDUPE = "isdCode";
var CURRENTLOCATION = "currentLocation";
var CURRENTROLE = "currentRole";
var DESCRIPTION = "description";
var DESIREDATEFROM = "desireDateFrom";
var DESIREDATETO = "desireDateTo";
var DOB = "dob";
var DPID = "dpId";
var EMAIL = "email";
var EMPLOYEEID = "employeeID";
var EMAILATTACHMENT = "emailAttachment";
var EMAILID = "emailId";
var EXISTINGCUSTOMER = "existingCustomer";
var EXPERIENCE = "experience";
var FILENAME = "fileName";
var FILETYPE = "fileType";
var FLATNOBLDGNAME = "flatNoBldgName";
var FOLIONO = "folioNo";
var FORMNAME = "formName";
var FORMURL = "formUrl";
var GENDER = "gender";
var HDFCDASHCASETYPE = "hdfcDashCaseType";
var HDFCDASHCATEGORY = "hdfcDashCategory";
var HDFCDASHFILENUMBERTEXT = "hdfcDashFileNumberText";
var HDFCDASHMODE = "hdfcDashMode";
var HDFCDASHSUBCATEGORY = "hdfcDashSubCategory";
var HDFCDASHSUBMODE = "hdfcDashSubMode";
var INTERVIEWLOCATION = "interviewLocation";
var INTERVIEWPROFILE = "interviewProfile";
var JOBID = "jobId"
var LANGUAGE = "language";
var LASTNAME = "lastName";
var LOANAMOUNT = "loanAmount";
var LOANPURPOSE = "loanPurpose";
var LOANTYPE = "loanType";
var LOCATION = "location";
var MAILINGADDRESS = "mailingAddress";
var MARITALSTATUS = "maritalStatus";
var MEMBERSHIPNUMBER = "membershipNumber";
var MOBILEAREACODE = "mobileAreaCode";
var MOBILENO = "mobileNo";
var MONTHLYINCOME = "monthlyIncome";
var NAME = "name";
var NEARESTOFFICE = "nearestOffice";
var OCCUPATION = "occupation";
var OFFICESINMIDDLEEAST = "officesInMiddleEast";
var ORIGIN = "origin";
var OTHERLANGUAGE = "otherLanguage";
var OTPVALUE = "otpValue";
var PASSCATEGORY = "passCategory";
var PERMANENTADDRESS = "permanentAddress";
var PERMANENTCITY = "permanentCity";
var PERMANENTSTATE = "permanentState";
var PHONENO = "phoneNo";
var PINCODE = "pincode";
var PREFERREDCITY = "preferredCity";
var PREFERREDLOCATION = "preferredLocation";
var PREFERREDSTATE = "preferredState";
var PRESENTCITY = "presentCity";
var PRESENTSTATE = "presentState";
var PRODUCT = "product";
var PRODUCTFAMILY = "productFamily";
var PRODUCTTYPE = "productType";
var PROGRAMMETITLEPROGRAMMEPURPOSE = "programmeTitleProgrammePurpose";
var PROGRAMMETYPE = "programmeType";
var PROPLOCATION = "propLocation";
var PROPSELECTED = "propSelected";
var REFERENCEID = "referenceId";
var REFTYPE = "referenceType";
var RELATIONSHIP = "relationship";
var RELATIVECURRENTLYWORKING = "relativeCurrentlyWorking";
var RELATIVENAME = "relativeName";
var REQUESTNUMBER = "requestNumber";
var RESIDENTTYPE = "residentType";
var RESUME = "resume";
var ROADNONAME = "roadNoName";
var SELECTPRODUCT = "selectProduct";
var SERVICEBRANCH = "serviceBranch";
var SOURCE = "source";
var STATENAME = "stateName";
var SUBSOURCE = "subSource";
var SUBJECT = "subject";
var TELEPHONENO = "telephoneNo";
var TERMSOURCE = "termSource";
var TITLE = "title";
var TYPESOFROOMSREQUIRED = "typesOfRoomsRequired";
var VISITEDHDFCSERVICECENTRE = "visitedHdfcServiceCentre";
var WORKEXP = "workExp";
var WRITEQUERY = "writeQuery";
var ENABLE = "enable";

function addDefaultRequest(reqObj, currentReq) {
  reqObj[NAME] = currentReq.name;
  reqObj[EMAILID] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
  reqObj[MOBILENO] = currentReq.mobileNo;
  reqObj[COUNTRY] = currentReq.countryName;
  reqObj[COUNTRYCODE] = currentReq.countryCode;
  reqObj[COUNTRYCODEDUPE] = currentReq.countryCode;
  reqObj[PINCODE] = currentReq.cust_pincode;
  reqObj[CITY] = currentReq.cityName;
  reqObj[CONSENTCONTENT] = currentReq.consent_content;
  // reqObj[HDFCDASHMODE] = currentReq.hdfc_dash_mode_c;
}

function parseAcademics(currentReq) {

  var academics = []

  if (currentReq.academics) {
    currentReq.academics.forEach(function (obj) {
      academics.push({
        repId: obj.repId,
        qualification: obj.qualification,
        fieldStudy: obj.fieldstudy,
        institute: obj.institute,
        university: obj.university,
        percentage: obj.percentage,
        passingYear: obj['passing-year']
      })
    })
  }

  return academics
}

function parseWork(currentReq) {

  var work_exp = []

  if (currentReq.work_exp) {
    currentReq.work_exp.forEach(function (obj) {
      work_exp.push({
        repId: obj.repId,
        companyName: obj['company-name'],
        designation: obj.designation,
        currentCompany: obj['current-company'],
        fromMonth: obj['from-month'],
        fromYear: obj['from-year'],
        toMonth: obj['to-month'],
        toYear: obj['to-year'],
        industry: obj.industry,
        ctc: obj.ctc,
        jobDesc: obj['job-desc']
      })
    })
  }

  return work_exp;
}

var parserObj = {
  "lmspushlead": function (reqObj, currentReq) {

    addDefaultRequest(reqObj, currentReq)

    // Form Fields
    reqObj[OCCUPATION] = currentReq.occupation;
    reqObj[PROPSELECTED] = currentReq.prop_selected;
    reqObj[OFFICESINMIDDLEEAST] = currentReq.reference_our_offices_in_middle_east;
    reqObj[MOBILEAREACODE] = currentReq.referenceAreaCode;
    if (!currentReq[SERVICEBRANCH]) reqObj[PROPLOCATION] = currentReq.propertyName;
    reqObj[LOANTYPE] = currentReq.loan_type;
    reqObj[REFERENCEID] = currentReq.reference_id
    reqObj[OTPVALUE] = currentReq.otpValue

    reqObj[ENABLE] = currentReq.enable // for the new home loan campaign form
    // Mismatched Fields
    reqObj[SERVICEBRANCH] = currentReq[SERVICEBRANCH]; // AGIF
    reqObj[VISITEDHDFCSERVICECENTRE] = currentReq[VISITEDHDFCSERVICECENTRE]; // QR Walkin
    reqObj[CORPORATENAME] = currentReq[CORPORATENAME]; // Corporate QR
    reqObj[PASSCATEGORY] = currentReq[PASSCATEGORY]; // Singapore Oct11
    reqObj[MONTHLYINCOME] = currentReq[MONTHLYINCOME]; // NRIs2
    reqObj[LOANPURPOSE] = currentReq.loanPurpose;
    reqObj[RESIDENTTYPE] = currentReq.residentType;
    reqObj[LOANAMOUNT] = currentReq.loan_amount;
    if (currentReq.cust_term_source && currentReq.leadSourceName && currentReq.cust_sub_source) {
      reqObj[SOURCE] = currentReq.leadSourceName;
      reqObj[SUBSOURCE] = currentReq.cust_sub_source;
      reqObj[TERMSOURCE] = currentReq.cust_term_source;
    }
    // reqObj[ADDRESSLINEINFO1] = currentReq.cust_addln_info1;
    // reqObj[ADDRESSLINEINFO2] = currentReq.cust_addln_info2;
    // reqObj[LOANPURPOSE] = currentReq.cust_loan_purpose;
    // reqObj[REFTYPE] = currentReq.cust_ref_type;
    // reqObj[PRODUCT] = currentReq.cust_product;
    // reqObj[CONSENTTAKENMODE] = currentReq.consent_taken_mode;

    // reqObj[ADDRESSLINEINFO3] = currentReq.cust_addln_info3;
    // reqObj[ADDRESSLINEINFO4] = currentReq.cust_addln_info4;
  },

  "salesforce": function (reqObj, currentReq) {

    addDefaultRequest(reqObj, currentReq)


    // Form Fields
    reqObj[HDFCDASHCASETYPE] = currentReq.hdfc_dash_case_type_c;
    reqObj[HDFCDASHCATEGORY] = currentReq.hdfc_dash_category_c;
    reqObj[HDFCDASHSUBCATEGORY] = currentReq.hdfc_dash_sub_category__c;
    reqObj[HDFCDASHFILENUMBERTEXT] = currentReq.hdfc_dash_file_numbertext_c;
    reqObj[DESCRIPTION] = currentReq.description;

    // Hidden Fields
    // reqObj[EXISTINGCUSTOMER] = currentReq.existing_customer;
    // reqObj[PRODUCTTYPE] = currentReq.CUST_PRODUCT_TYPE;
    // reqObj[ORIGIN] = currentReq.origin;
    // reqObj[HDFCDASHSUBMODE] = currentReq.hdfc_dash_sub_mode_c;
  },

  "auctionProperty": function (reqObj, currentReq) {

    addDefaultRequest(reqObj, currentReq)

    reqObj[PROPLOCATION] = currentReq.prop_selected;
    reqObj[BUDGET] = currentReq.loan_amount;
    try {
      reqObj[EMPLOYEEID] = currentReq.employeeID;
    } catch (error) {
      console.warn("Error!!");
    }

    // reqObj[REFTYPE] = currentReq.cust_ref_type;
  },

  "allSalesForceApi": function (reqObj, currentReq) {

    addDefaultRequest(reqObj, currentReq)

    // Hidden Fields
    delete reqObj[NAME];
    reqObj[LASTNAME] = currentReq.name;
    if (currentReq.cust_term_source && currentReq.leadSourceName && currentReq.cust_sub_source) {
      reqObj[SOURCE] = currentReq.leadSourceName;
      reqObj[SUBSOURCE] = currentReq.cust_sub_source;
      reqObj[TERMSOURCE] = currentReq.cust_term_source;
    }
    // reqObj[LOANPURPOSE] = currentReq.cust_loan_purpose;
    // reqObj[PRODUCTFAMILY] = currentReq.cust_product;
    // reqObj[REFTYPE] = currentReq.cust_ref_type;
  },

  "send": function (reqObj, currentReq) {
    reqObj[APINAME] = 'send-otp';
    reqObj[REQUESTNUMBER] = currentReq.requestNumber || "1";
    reqObj[MOBILENO] = currentReq.mobileNo;
    reqObj[FORMNAME] = currentReq.formName || currentReq.form_name;
    if (reqObj.formName == 'Campaign Middle East - NRI') {
      reqObj[COUNTRYCODE] = currentReq.countryCode
    }
  },

  
  "campaign-careers": function (reqObj, currentReq) {
    reqObj[APINAME] = 'campaign-careers'
    reqObj[NAME] = currentReq.name;
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[CURRENTLOCATION] = currentReq.cityName;
    reqObj[PREFERREDLOCATION] = currentReq.propertyName;
    reqObj[AGE] = currentReq.description;
    reqObj[EXPERIENCE] = currentReq.cust_addln_info3;
    reqObj[CURRENTROLE] = currentReq.cust_addln_info4;
    reqObj[RESUME] = currentReq.resume;
    reqObj[FILETYPE] = currentReq.file_type;
    reqObj[FILENAME] = currentReq.file_name;
    reqObj[EMAILATTACHMENT] = currentReq.file_base64;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "investors-desk": function (reqObj, currentReq) {
    reqObj[APINAME] = 'investors-desk';
    reqObj[NAME] = currentReq.name;
    reqObj[EMAIL] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[DPID] = currentReq.hdfc_dash_category_c;
    reqObj[CLIENTIDFOLIONO] = currentReq.hdfc_dash_sub_category__c;
    reqObj[WRITEQUERY] = currentReq.description;
    reqObj[CONTACTNUMBER] = currentReq.mobileNo;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "trust-application": function (reqObj, currentReq) {
    reqObj[APINAME] = 'trust-application'
    reqObj[NAME] = currentReq.name;
    reqObj[MAILINGADDRESS] = currentReq.hdfc_dash_category_c;
    reqObj[PHONENO] = currentReq.mobileNo;
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[EMAILID] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[NEARESTOFFICE] = currentReq.hdfc_dash_sub_category__c;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "individual-application": function (reqObj, currentReq) {
    reqObj[APINAME] = 'individual-application'
    reqObj[NAME] = currentReq.name;
    reqObj[MOBILENO] = currentReq.mobileNo;
    reqObj[EMAILID] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[NEARESTOFFICE] = currentReq.hdfc_dash_sub_category__c;
    reqObj[MAILINGADDRESS] = currentReq.hdfc_dash_category_c;
    reqObj[FLATNOBLDGNAME] = currentReq.hdfc_dash_file_numbertext_c;
    reqObj[ROADNONAME] = currentReq.description;
    reqObj[CITYNAME] = currentReq.cityName;
    reqObj[STATENAME] = currentReq.stateName;
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[AUTOFILLED] = currentReq.prop_selected;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "annual-report": function (reqObj, currentReq) {
    reqObj[APINAME] = 'annual-report'
    reqObj[NAME] = currentReq.name;
    reqObj[EMAIL] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[DPID] = currentReq.hdfc_dash_category_c;
    reqObj[CLIENTID] = currentReq.hdfc_dash_sub_category__c;
    reqObj[FOLIONO] = currentReq.description;
    reqObj[TELEPHONENO] = currentReq.mobileNo;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "investor-service": function (reqObj, currentReq) {
    reqObj[APINAME] = 'investor-service'
    reqObj[NAME] = currentReq.name;
    reqObj[EMAILID] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[DPID] = currentReq.hdfc_dash_category_c;
    reqObj[CLIENTID] = currentReq.hdfc_dash_sub_category__c;
    reqObj[FOLIONO] = currentReq.description;
    reqObj[CONTACTNO] = currentReq.mobileNo;
    reqObj[SUBJECT] = currentReq.hdfc_dash_case_type_c;
    reqObj[CONTENTS] = currentReq.address;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "dsa-on-mail": function (reqObj, currentReq) {
    reqObj[APINAME] = 'dsa-on-mail'
    reqObj[NAME] = currentReq.name;
    reqObj[EMAIL] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[CONTACTNUMBER] = currentReq.mobileNo;
    reqObj[BUSINESSSOURCINGCITY] = currentReq.description;
    reqObj[SELECTPRODUCT] = currentReq.loan_type;
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "recurring-plans": function (reqObj, currentReq) {
    reqObj[APINAME] = 'recurring-plans'
    reqObj[NAME] = currentReq.name;
    reqObj[EMAIL] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[PHONENO] = currentReq.mobileNo;
    reqObj[NEARESTOFFICE] = currentReq.hdfc_dash_sub_category__c;
    reqObj[MAILINGADDRESS] = currentReq.hdfc_dash_category_c;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "ht-parekh-marg": function (reqObj, currentReq) {
    reqObj[APINAME] = 'ht-parekh-marg'
    reqObj[NAME] = currentReq.name;
    reqObj[EMAIL] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim();
    reqObj[MOBILENO] = currentReq.mobileNo;
    reqObj[PINCODE] = currentReq.cust_pincode;
    reqObj[MEMBERSHIPNUMBER] = currentReq['membership-number']
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "chf-contact-us": function (reqObj, currentReq) {
    reqObj[APINAME] = 'chf-contact-us'
    reqObj[COMPANYNAME] = currentReq.hdfc_dash_case_type_c
    reqObj[ADDRESS] = currentReq.address
    reqObj[PROGRAMMETYPE] = currentReq.description
    reqObj[APPROXPROGRAMMEDAYS] = currentReq.loan_tenure
    reqObj[DESIREDATEFROM] = currentReq.hdfc_dash_category_c
    reqObj[DESIREDATETO] = currentReq.hdfc_dash_sub_category__c
    reqObj[APPROXNUMBEROFPARTICIPANTS] = currentReq.occupation
    reqObj[TYPESOFROOMSREQUIRED] = currentReq.purpose
    reqObj[APPROXNUMBEROFROOMSREQUIRED] = currentReq.cust_pincode
    reqObj[PROGRAMMETITLEPROGRAMMEPURPOSE] = currentReq.hdfc_dash_file_numbertext_c
    reqObj[COORDINATORNAME] = currentReq.reporting_branch
    reqObj[COORDINATORDEPARTMENT] = currentReq.residentType
    reqObj[COORDINATORDESIGNATION] = currentReq.referenceLoanProduct
    reqObj[COORDINATOREMAILID] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim()
    reqObj[COORDINATORLANDLINENUMBER] = currentReq.hdfc_dash_sub_mode_c
    reqObj[COORDINATORMOBILENUMBER] = currentReq.hdfc_dash_mode_c
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  },

  "apply-now": function (reqObj, currentReq) {
    reqObj[APINAME] = 'apply-now'
    reqObj[JOBID] = currentReq.jobId;
    reqObj[TITLE] = currentReq.name_title;
    reqObj[NAME] = currentReq.name
    reqObj[EMAILID] = currentReq.email == undefined ? currentReq.email : currentReq.email.trim()
    reqObj[DOB] = currentReq.dob;
    reqObj[GENDER] = currentReq.gender;
    reqObj[MARITALSTATUS] = currentReq['marital-status'];
    reqObj[LANGUAGE] = currentReq['language-select']
    reqObj[OTHERLANGUAGE] = currentReq['other-language'];
    reqObj[PRESENTSTATE] = currentReq['pres-state'];
    reqObj[PRESENTCITY] = currentReq['pres-city'];
    reqObj[PERMANENTADDRESS] = currentReq['permanent-address'];
    reqObj[PERMANENTSTATE] = currentReq['perm-state'];
    reqObj[PERMANENTCITY] = currentReq['perm-city'];
    reqObj[MOBILENO] = currentReq.mobileNo;
    reqObj[ALTMOBILENO] = currentReq.altMobileNo;
    if (currentReq.academics) reqObj[ACADEMICS] = parseAcademics(currentReq)
    if (currentReq.work_exp) reqObj[WORKEXP] = parseWork(currentReq)
    reqObj[PREFERREDSTATE] = currentReq['pref-state'];
    reqObj[PREFERREDCITY] = currentReq['pref-city'];
    reqObj[RELATIVECURRENTLYWORKING] = currentReq['relative-currently-working'];
    reqObj[RELATIVENAME] = currentReq['relative-name'];
    reqObj[RELATIONSHIP] = currentReq.relationship;
    reqObj[LOCATION] = currentReq.location;
    reqObj[APPEAREDFORANINTERVIEW] = currentReq['appeared-for-an-interview'];
    reqObj[INTERVIEWPROFILE] = currentReq['interview-profile'];
    reqObj[INTERVIEWLOCATION] = currentReq['interview-location'];
    reqObj[RESUME] = currentReq.resume;
    reqObj[FILETYPE] = currentReq.file_type;
    reqObj[FILENAME] = currentReq.file_name;
    reqObj[EMAILATTACHMENT] = currentReq.file_base64;
    reqObj[CONSENTCONTENT] = currentReq.consent_content;
    reqObj[SOURCE] = currentReq.leadSourceName;
    reqObj[SUBSOURCE] = currentReq.cust_sub_source;
    reqObj[TERMSOURCE] = currentReq.cust_term_source;
  }
}

export function parseRequest(currentReq) {
  var reqObj = {}

  if (currentReq.apiRef != "send") {
    reqObj[APINAME] = currentReq.apiName || 'lmspushlead';
    if (currentReq.apiName == 'allSalesForceApi') {
      reqObj[FORMNAME] = 'Common Web2Click Form RI'
    } else {
      reqObj[FORMNAME] = currentReq.form_name || currentReq.formName;
    }
    reqObj[FORMURL] = currentReq.form_url;
    try {
      var locationHref = new URL(location.href);
      var params = locationHref.search.replace("?", "");
      params.split("&").forEach(function (eachParams) {
        eachParams = decodeURIComponent(eachParams);
        var paramskey = eachParams.split("=")[0];
        var paramsval = eachParams.split("=")[1];
        if (paramskey == "cust_source") {
          reqObj[SOURCE] = paramsval;
        } else if (paramskey == "cust_sub_source") {
          reqObj[SUBSOURCE] = paramsval;
        } else if (paramskey == "cust_term_source") {
          reqObj[TERMSOURCE] = paramsval;
        }
      });
    } catch (error) {
      console.warn(error);
    }
  }

  parserObj[currentReq.apiRef](reqObj, currentReq)

  return reqObj;
}