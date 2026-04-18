package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendIndividualApplicationModel {
    String sequenceNo;
    String formUrl ;
    String name ;
    String emailId ;
    String mobileNo ;
    String nearestOffice ;
    String flatNoBldgName ;
    String roadNoName ;
    String cityName ;
    String stateName ;
    String pincode ;
    String autoFilled ;
    String consentContent ;
    String source;
    String subSource;
    String termSource;
    String  refId;
    String request;
    String response;


    @JsonProperty(DBConstants.Columns.FORM_URL)
    public String getFormUrl() {
        return formUrl;
    }

    @JsonProperty(Literals.SmtpModel.FORM_URL)
    public void setFormUrl(String formUrl) {
        this.formUrl = formUrl;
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
    public String getEmailId() {
        return emailId;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.EMAIL_ID)
    public void setEmailId(String emailId) {
        this.emailId = emailId;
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
    @JsonProperty(DBConstants.Columns.NEAREST_OFFICE)
    public String getNearestOffice() {
        return nearestOffice;
    }

    @JsonProperty(Literals.SmtpModel.NEAREST_OFFICE)
    public void setNearestOffice(String nearestOffice) {
        this.nearestOffice = nearestOffice;
    }
    @JsonProperty(DBConstants.Columns.FLAT_DETAILS)
    public String getFlatNoBldgName() {
        return flatNoBldgName;
    }

    @JsonProperty(Literals.SmtpModel.FLAT_DETAILS)
    public void setFlatNoBldgName(String flatNoBldgName) {
        this.flatNoBldgName = flatNoBldgName;
    }
    @JsonProperty(DBConstants.Columns.ROAD_NAME)
    public String getRoadNoName() {
        return roadNoName;
    }

    @JsonProperty(Literals.SmtpModel.ROAD_NAME)
    public void setRoadNoName(String roadNoName) {
        this.roadNoName = roadNoName;
    }


    @JsonProperty(DBConstants.Columns.CITY)
    public String getCityName() {
        return cityName;
    }

    @JsonProperty(Literals.SmtpModel.CITY)
    public void setCityName(String cityName) {
        this.cityName = cityName;
    }
    @JsonProperty(DBConstants.Columns.STATE)
    public String getStateName() {
        return stateName;
    }

    @JsonProperty(Literals.SmtpModel.STATE)
    public void setStateName(String stateName) {
        this.stateName = stateName;
    }
    @JsonProperty(DBConstants.Columns.PINCODE)
    public String getPincode() {
        return pincode;
    }

    @JsonProperty(Literals.SmtpModel.PINCODE)
    public void setPincode(String pincode) {
        this.pincode = pincode;
    }
    @JsonProperty(DBConstants.Columns.AUTO_FILLED)
    public String getAutoFilled() {
        return autoFilled;
    }

    @JsonProperty(Literals.SmtpModel.AUTO_FILLED)
    public void setAutoFilled(String autoFilled) {
        this.autoFilled = autoFilled;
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
}
