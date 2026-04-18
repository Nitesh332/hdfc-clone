package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendInvestorDestModel {
    String formUrl ;
    String name ;
    String dpId ;
    String clientIdFolioNo ;
    String contactNumber ;
    String writeQuery ;
    String source;
    String subSource;
    String termSource;
    String  refId;
    String request;
    String response;
    String emailId;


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

    @JsonProperty(DBConstants.Columns.DP_ID)
    public String getDpId() {
        return dpId;
    }
    @JsonProperty(DBConstants.Columns.DP_ID)
    public void setDpId(String dpId) {
        this.dpId = dpId;
    }
    @JsonProperty(DBConstants.Columns.CLIENT_ID_FOLIO_NO)
    public String getClientIdFolioNo() {
        return clientIdFolioNo;
    }
    @JsonProperty(DBConstants.Columns.CLIENT_ID_FOLIO_NO)
    public void setClientIdFolioNo(String clientIdFolioNo) {
        this.clientIdFolioNo = clientIdFolioNo;
    }
    @JsonProperty(DBConstants.Columns.MOBILE_NO)
    public String getContactNumber() {
        return contactNumber;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.MOBILE_NO)
    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }
    @JsonProperty(DBConstants.Columns.WRITE_QUERY)
    public String getWriteQuery() {
        return writeQuery;
    }
    @JsonProperty(DBConstants.Columns.WRITE_QUERY)
    public void setWriteQuery(String writeQuery) {
        this.writeQuery = writeQuery;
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

    @JsonProperty(DBConstants.Columns.EMAIL_ID)
    public String getEmailId() {
        return emailId;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.EMAIL_ID)
    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }
}
