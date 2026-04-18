package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendCampaignCareersModel {
    String formUrl ;
    String name ;
    String pincode ;
    String currentLocation ;
    String preferredLocation ;
    String age ;
    String experience ;
    String currentRole ;
    String emailAttachment ;
    String fileName ;
    String fileType;
    String source;
    String subSource;
    String termSource;
    String  refId;
    String request;
    String response;

    String awsS3Uel;


    @JsonProperty(DBConstants.Columns.FORM_URL)
    public String getFormUrl() {
        return formUrl;
    }
    @JsonProperty(DBConstants.Columns.FORM_URL)
    public void setFormUrl(String formUrl) {
        this.formUrl = formUrl;
    }

    @JsonProperty(DBConstants.Columns.NAME)
    public String getName() {
        return name;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.NAME)
    public void setName(String name) {
        this.name = name;
    }

    @JsonProperty(DBConstants.Columns.PINCODE)
    public String getPincode() {
        return pincode;
    }
    @JsonProperty(DBConstants.Columns.PINCODE)
    public void setPincode(String pincode) {
        this.pincode = pincode;
    }

    @JsonProperty(DBConstants.Columns.CURRENT_LOCATION)
    public String getCurrentLocation() {
        return currentLocation;
    }
    @JsonProperty(DBConstants.Columns.CURRENT_LOCATION)
    public void setCurrentLocation(String currentLocation) {
        this.currentLocation = currentLocation;
    }

    @JsonProperty(DBConstants.Columns.PREFERRED_LOCATION)
    public String getPreferredLocation() {
        return preferredLocation;
    }
    @JsonProperty(DBConstants.Columns.PREFERRED_LOCATION)
    public void setPreferredLocation(String preferredLocation) {
        this.preferredLocation = preferredLocation;
    }
    @JsonProperty(DBConstants.Columns.AGE)
    public String getAge() {
        return age;
    }
    @JsonProperty(DBConstants.Columns.AGE)
    public void setAge(String age) {
        this.age = age;
    }
    @JsonProperty(DBConstants.Columns.EXPERIENCE)
    public String getExperience() {
        return experience;
    }
    @JsonProperty(DBConstants.Columns.EXPERIENCE)
    public void setExperience(String experience) {
        this.experience = experience;
    }
    @JsonProperty(DBConstants.Columns.CURRENT_ROLE)
    public String getCurrentRole() {
        return currentRole;
    }
    @JsonProperty(DBConstants.Columns.CURRENT_ROLE)
    public void setCurrentRole(String currentRole) {
        this.currentRole = currentRole;
    }
    @JsonProperty(DBConstants.Columns.EMAIL_ATTACHMENT)
    public String getEmailAttachment() {
        return emailAttachment;
    }
    @JsonProperty(DBConstants.Columns.EMAIL_ATTACHMENT)
    public void setEmailAttachment(String emailAttachment) {
        this.emailAttachment = emailAttachment;
    }
    @JsonProperty(DBConstants.Columns.FILE_NAME)
    public String getFileName() {
        return fileName;
    }
    @JsonProperty(DBConstants.Columns.FILE_NAME)
    public void setFileName(String fileName) {
        this.fileName = fileName;
    }
    @JsonProperty(DBConstants.Columns.FILE_TYPE)
    public String getFileType() {
        return fileType;
    }
    @JsonProperty(DBConstants.Columns.FILE_TYPE)
    public void setFileType(String fileType) {
        this.fileType = fileType;
    }



    @JsonProperty(DBConstants.Columns.SOURCE)
    public String getSource() {
        return source;
    }
    @JsonProperty(DBConstants.Columns.SOURCE)
    public void setSource(String source) {
        this.source = source;
    }
    @JsonProperty(DBConstants.Columns.SUB_SOURCE)
    public String getSubSource() {
        return subSource;
    }
    @JsonProperty(DBConstants.Columns.SUB_SOURCE)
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
    @JsonProperty(DBConstants.Columns.REF_ID)
    public void setRefId(String refId) {
        this.refId = refId;
    }
    @JsonProperty(DBConstants.Columns.REQUEST)
    public String getRequest() {
        return request;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.REQUEST)
    public void setRequest(String request) {
        this.request = request;
    }
    @JsonProperty(DBConstants.Columns.RESPONSE)
    public String getResponse() {
        return response;
    }
    @JsonProperty(DBConstants.Columns.RESPONSE)
    public void setResponse(String response) {
        this.response = response;
    }
    @JsonProperty(DBConstants.Columns.AWS_S3_URL)
    public String getAwsS3Uel() {
        return awsS3Uel;
    }
    @JsonProperty(Literals.SmtpModel.AWS_S3_URL)
    public void setAwsS3Uel(String awsS3Uel) {
        this.awsS3Uel = awsS3Uel;
    }
}
