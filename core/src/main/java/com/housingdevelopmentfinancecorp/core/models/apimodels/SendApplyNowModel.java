package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendApplyNowModel {
    String formUrl ;
    String jobId;
    String title ;
    String name ;
    String email ;
    String dob ;
    String gender ;
    String maritalStatus ;
    String language ;
    String otherLanguage ;
    String presState ;
    String presCity ;
    String permanentAddress ;
    String permState ;
    String permCity ;
    String mobileNo ;
    String altMobileNo ;
    String prefState ;
    String prefCity ;
    String relativeCurrentlyWorking ;
    String relativeName ;
    String relationship ;
    String location ;
    String appearedForAnInterview ;
    String interviewProfile ;
    String interviewLocation ;
    String fileType ;
    String fileName ;
    String emailAttachment ;
    String consentContent ;
    String source;
    String subSource;
    String termSource;
    String  refId;
    String request;
    String response;
    String s3Url;

    @JsonProperty(DBConstants.Columns.FORM_URL)
    public String getFormUrl() {
        return formUrl;
    }
    @JsonProperty(Literals.SmtpModel.FORM_URL)
    public void setFormUrl(String formUrl) {
        this.formUrl = formUrl;
    }
    @JsonProperty(DBConstants.Columns.TITLE)
    public String getTitle() {
        return title;
    }
    @JsonProperty(Literals.SmtpModel.TITLE)
    public void setTitle(String title) {
        this.title = title;
    }

    @JsonProperty(DBConstants.Columns.NAME)
    public String getName() {
        return name;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.NAME)
    public void setName(String name) {
        this.name = name;
    }

    @JsonProperty(DBConstants.Columns.EMAIL_ID)
    public String getEmail() {
        return email;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.EMAIL_ID)
    public void setEmail(String email) {
        this.email = email;
    }

    @JsonProperty(DBConstants.Columns.DOB)
    public String getDob() {
        return dob;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.DOB)
    public void setDob(String dob) {
        this.dob = dob;
    }
    @JsonProperty(DBConstants.Columns.GENDER)
    public String getGender() {
        return gender;
    }
    @JsonProperty(Literals.SmtpModel.GENDER)
    public void setGender(String gender) {
        this.gender = gender;
    }
    @JsonProperty(DBConstants.Columns.MARRITAL_STATUS)
    public String getMaritalStatus() {
        return maritalStatus;
    }
    @JsonProperty(Literals.SmtpModel.MARITAL_STATUS)
    public void setMaritalStatus(String maritalStatus) {
        this.maritalStatus = maritalStatus;
    }
    @JsonProperty(DBConstants.Columns.LANGUAGE)
    public String getLanguage() {
        return language;
    }
    @JsonProperty(Literals.SmtpModel.LANGUAGE)
    public void setLanguage(String language) {
        this.language = language;
    }
    @JsonProperty(DBConstants.Columns.OTHER_LANGUAGE)
    public String getOtherLanguage() {
        return otherLanguage;
    }
    @JsonProperty(Literals.SmtpModel.OTHER_LANGUAGE)
    public void setOtherLanguage(String otherLanguage) {
        this.otherLanguage = otherLanguage;
    }
    @JsonProperty(DBConstants.Columns.PRESENT_STATE)
    public String getPresState() {
        return presState;
    }
    @JsonProperty(Literals.SmtpModel.PRESENT_STATE)
    public void setPresState(String presState) {
        this.presState = presState;
    }
    @JsonProperty(DBConstants.Columns.PRESENT_CITY)
    public String getPresCity() {
        return presCity;
    }
    @JsonProperty(Literals.SmtpModel.PRESENT_CITY)
    public void setPresCity(String presCity) {
        this.presCity = presCity;
    }
    @JsonProperty(DBConstants.Columns.PERMANENT_ADDRESS)
    public String getPermanentAddress() {
        return permanentAddress;
    }
    @JsonProperty(Literals.SmtpModel.PERMANENT_ADDRESS)
    public void setPermanentAddress(String permanentAddress) {
        this.permanentAddress = permanentAddress;
    }
    @JsonProperty(DBConstants.Columns.PERMANENT_STATE)
    public String getPermState() {
        return permState;
    }
    @JsonProperty(Literals.SmtpModel.PERMANENT_STATE)
    public void setPermState(String permState) {
        this.permState = permState;
    }
    @JsonProperty(DBConstants.Columns.PERMANENT_CITY)
    public String getPermCity() {
        return permCity;
    }
    @JsonProperty(Literals.SmtpModel.PERMANENT_CITY)
    public void setPermCity(String permCity) {
        this.permCity = permCity;
    }

    @JsonProperty(DBConstants.Columns.MOBILE_NO)
    public String getMobileNo() {
        return mobileNo;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.MOBILE_NO)
    public void setMobileNo(String mobileNo) {
        this.mobileNo = mobileNo;
    }
    @JsonProperty(DBConstants.Columns.ALT_MOBILE_NO)
    public String getAltMobileNo() {
        return altMobileNo;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.ALT_MOBILE_NO)
    public void setAltMobileNo(String altMobileNo) {
        this.altMobileNo = altMobileNo;
    }
       @JsonProperty(DBConstants.Columns.PREFERRED_STATE)
    public String getPrefState() {
        return prefState;
    }
    @JsonProperty(Literals.SmtpModel.PREFERRED_STATE)
    public void setPrefState(String prefState) {
        this.prefState = prefState;
    }
    @JsonProperty(DBConstants.Columns.PREFERRED_CITY)
    public String getPrefCity() {
        return prefCity;
    }
    @JsonProperty(Literals.SmtpModel.PREFERRED_CITY)
    public void setPrefCity(String prefCity) {
        this.prefCity = prefCity;
    }
    @JsonProperty(DBConstants.Columns.RELATIVE_CURRENTLY_WORKING)
    public String getRelativeCurrentlyWorking() {
        return relativeCurrentlyWorking;
    }
    @JsonProperty(Literals.SmtpModel.RELATIVE_CURRENTLY_WORKING)
    public void setRelativeCurrentlyWorking(String relativeCurrentlyWorking) {
        this.relativeCurrentlyWorking = relativeCurrentlyWorking;
    }
    @JsonProperty(DBConstants.Columns.RELATIVE_NAME)
    public String getRelativeName() {
        return relativeName;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.RELATIVE_NAME)
    public void setRelativeName(String relativeName) {
        this.relativeName = relativeName;
    }
    @JsonProperty(DBConstants.Columns.RELATIONSHIP)
    public String getRelationship() {
        return relationship;
    }
    @JsonProperty(Literals.SmtpModel.RELATIONSHIP)
    public void setRelationship(String relationship) {
        this.relationship = relationship;
    }

    @JsonProperty(DBConstants.Columns.LOCATION)
    public String getLocation() {
        return location;
    }
    @JsonProperty(Literals.SmtpModel.LOCATION)
    public void setLocation(String location) {
        this.location = location;
    }
    @JsonProperty(DBConstants.Columns.APPEARED_FOR_INTERVIEW)
    public String getAppearedForAnInterview() {
        return appearedForAnInterview;
    }
    @JsonProperty(Literals.SmtpModel.APPEARED_FOR_AN_INTERVIEW)
    public void setAppearedForAnInterview(String appearedForAnInterview) {
        this.appearedForAnInterview = appearedForAnInterview;
    }
    @JsonProperty(DBConstants.Columns.INTERVIEW_PROFILE)
    public String getInterviewProfile() {
        return interviewProfile;
    }
    @JsonProperty(Literals.SmtpModel.INTERVIEW_PROFILE)
    public void setInterviewProfile(String interviewProfile) {
        this.interviewProfile = interviewProfile;
    }
    @JsonProperty(DBConstants.Columns.INTERVIEW_LOCATION)
    public String getInterviewLocation() {
        return interviewLocation;
    }
    @JsonProperty(Literals.SmtpModel.INTERVIEW_LOCATION)
    public void setInterviewLocation(String interviewLocation) {
        this.interviewLocation = interviewLocation;
    }
    @JsonProperty(DBConstants.Columns.FILE_TYPE)
    public String getFileType() {
        return fileType;
    }
    @JsonProperty(Literals.SmtpModel.FILE_TYPE)
    public void setFileType(String fileType) {
        this.fileType = fileType;
    }
    @JsonProperty(DBConstants.Columns.FILE_NAME)
    public String getFileName() {
        return fileName;
    }
    @JsonProperty(Literals.SmtpModel.FILE_NAME)
    public void setFileName(String fileName) {
        this.fileName = fileName;
    }
    @JsonProperty(DBConstants.Columns.FILE_BASE64)
    public String getEmailAttachment() {
        return emailAttachment;
    }
    @JsonProperty(Literals.SmtpModel.FILE_BASE64)
    public void setEmailAttachment(String emailAttachment) {
        this.emailAttachment = emailAttachment;
    }
    @JsonProperty(DBConstants.Columns.CONSENT_CONTENT)
    public String getConsentContent() {
        return consentContent;
    }
    @JsonProperty(Literals.SmtpModel.CONSENT_CONTENT)
    public void setConsentContent(String consentContent) {
        this.consentContent = consentContent;
    }
    @JsonProperty(DBConstants.Columns.SOURCE)
    public String getSource() {
        return source;
    }
    @JsonProperty(Literals.SmtpModel.SOURCE)
    public void setSource(String source) {
        this.source = source;
    }
    @JsonProperty(DBConstants.Columns.SUB_SOURCE)
    public String getSubSource() {
        return subSource;
    }
    @JsonProperty(Literals.SmtpModel.SUB_SOURCE)
    public void setSubSource(String subSource) {
        this.subSource = subSource;
    }
    @JsonProperty(DBConstants.Columns.TERM_SOURCE)
    public String getTermSource() {
        return termSource;
    }
    @JsonProperty(Literals.SmtpModel.TERM_SOURCE)
    public void setTermSource(String termSource) {
        this.termSource = termSource;
    }
    @JsonProperty(DBConstants.Columns.REF_ID)
    public String getRefId() {
        return refId;
    }
    @JsonProperty(Literals.SmtpModel.REF_ID)
    public void setRefId(String refId) {
        this.refId = refId;
    }
    @JsonProperty(DBConstants.Columns.REQUEST)
    public String getRequest() {
        return request;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.REQUEST)
    public void setRequest(String request) {
        this.request = request;
    }
    @JsonProperty(DBConstants.Columns.RESPONSE)
    public String getResponse() {
        return response;
    }
    @JsonProperty(Literals.SmtpModel.RESPONSE)
    public void setResponse(String response) {
        this.response = response;
    }
    @JsonProperty(DBConstants.Columns.AWS_S3_URL)
    public String getS3Url() {
        return s3Url;
    }
    @JsonProperty(Literals.SmtpModel.AWS_S3_URL)
    public void setS3Url(String s3Url) {
        this.s3Url = s3Url;
    }
    @JsonProperty(DBConstants.Columns.JOB_ID)
    public String getJobId() {
        return jobId;
    }
    @JsonProperty(Literals.SmtpModel.JOB_ID)
    public void setJobId(String jobId) {
        this.jobId = jobId;
    }




}
