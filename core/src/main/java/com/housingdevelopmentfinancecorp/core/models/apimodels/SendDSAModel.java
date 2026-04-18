package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendDSAModel {
    String formUrl ;
    String name ;
    String email ;
    String contactNumber ;
    String businessSourcingCity ;
    String selectProduct ;
    String pincode ;
    String consentContent ;
    String source;
    String subSource;
    String termSource;
    String request;
    String refId;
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
    public String getEmail() {
        return email;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.EMAIL_ID)
    public void setEmail(String email) {
        this.email = email;
    }

    @JsonProperty(DBConstants.Columns.MOBILE_NO)
    public String getContactNumber() {
        return contactNumber;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.MOBILE_NO)
    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    @JsonProperty(DBConstants.Columns.BUSINESS_SOURCING_CITY)
    public String getBusinessSourcingCity() {
        return businessSourcingCity;
    }
    @JsonProperty(Literals.SmtpModel.BUSINESS_SOURCING_CITY)
    public void setBusinessSourcingCity(String businessSourcingCity) {
        this.businessSourcingCity = businessSourcingCity;
    }
    @JsonProperty(DBConstants.Columns.PRODUCT)
    public String getSelectProduct() {
        return selectProduct;
    }
    @JsonProperty(Literals.SmtpModel.PRODUCT)
    public void setSelectProduct(String selectProduct) {
        this.selectProduct = selectProduct;
    }
    @JsonProperty(DBConstants.Columns.PINCODE)
    public String getPincode() {
        return pincode;
    }
    @JsonProperty(Literals.SmtpModel.PINCODE)
    public void setPincode(String pincode) {
        this.pincode = pincode;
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
    @JsonProperty(DBConstants.Columns.CONSENT_CONTENT)
    public String getConsentContent() {
        return consentContent;
    }
    @JsonProperty(Literals.SmtpModel.CONSENT_CONTENT)
    public void setConsentContent(String consentContent) {
        this.consentContent = consentContent;
    }
}
