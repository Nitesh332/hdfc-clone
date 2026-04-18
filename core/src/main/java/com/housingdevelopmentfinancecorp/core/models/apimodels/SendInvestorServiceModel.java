package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendInvestorServiceModel {
    String formUrl ;
    String email ;
    String dpId ;
    String clientId ;
    String folioNo ;
    String telephoneNo ;
    String pincode ;
    String subject ;
    String content ;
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
    @JsonProperty(DBConstants.Columns.EMAIL_ID)
    public String getEmail() {
        return email;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.EMAIL_ID)
    public void setEmail(String email) {
        this.email = email;
    }
    @JsonProperty(DBConstants.Columns.DP_ID)
    public String getDpId() {
        return dpId;
    }
    @JsonProperty(Literals.SmtpModel.DP_ID)
    public void setDpId(String dpId) {
        this.dpId = dpId;
    }
    @JsonProperty(DBConstants.Columns.CLIENT_ID)
    public String getClientId() {
        return clientId;
    }
    @JsonProperty(Literals.SmtpModel.CLIENT_ID)
    public void setClientId(String clientId) {
        this.clientId = clientId;
    }
    @JsonProperty(DBConstants.Columns.FOLIO_NO)
    public String getFolioNo() {
        return folioNo;
    }
    @JsonProperty(Literals.SmtpModel.FOLIO_NO)
    public void setFolioNo(String folioNo) {
        this.folioNo = folioNo;
    }
    @JsonProperty(DBConstants.Columns.MOBILE_NO)
    public String getTelephoneNo() {
        return telephoneNo;
    }
    @EncryptData
    @JsonProperty(Literals.SmtpModel.MOBILE_NO)
    public void setTelephoneNo(String telephoneNo) {
        this.telephoneNo = telephoneNo;
    }
    @JsonProperty(DBConstants.Columns.PINCODE)
    public String getPincode() {
        return pincode;
    }
    @JsonProperty(Literals.SmtpModel.PINCODE)
    public void setPincode(String pincode) {
        this.pincode = pincode;
    }
    @JsonProperty(DBConstants.Columns.SUBJECT)
    public String getSubject() {
        return subject;
    }
    @JsonProperty(Literals.SmtpModel.SUBJECT)
    public void setSubject(String subject) {
        this.subject = subject;
    }
    @JsonProperty(DBConstants.Columns.CONTENT)
    public String getContent() {
        return content;
    }
    @JsonProperty(Literals.SmtpModel.CONTENTS)
    public void setContent(String content) {
        this.content = content;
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
