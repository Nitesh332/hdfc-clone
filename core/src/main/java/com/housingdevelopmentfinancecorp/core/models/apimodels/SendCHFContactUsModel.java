package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.models.encdecmodel.EncryptData;

public class SendCHFContactUsModel {
    String formName ;
    String formUrl ;
    String name ;
    String programmeType ;
    String approxProgrammeDays ;
    String approxNumberOfParticipants ;
    String typesOfRoomsRequired ;
    String approxNumberOfRoomsRequired ;
    String desireDateFrom ;
    String desireDateTo ;
    String programmeTitleProgrammePurpose ;
    String coordinatorName ;
    String coordinatorDepartment ;
    String coordinatorsDesignation ;
    String coordinatorEmailid ;
    String coordinatorLandlineNumber ;
    String coordinatorMobileNumber ;
    String consentContent ;
    String source;
    String subSource;
    String termSource;
    String  refId;
    String request;
    String response;
    String companyName;
    String  address;


    @JsonProperty(DBConstants.Columns.FORM_URL)
    public String getFormUrl() {
        return formUrl;
    }
    @JsonProperty(DBConstants.Columns.FORM_URL)
    public void setFormUrl(String formUrl) {
        this.formUrl = formUrl;
    }
    @JsonProperty(DBConstants.Columns.PROGRAMME_TYPE)
    public String getProgrammeType() {
        return programmeType;
    }
    @JsonProperty(DBConstants.Columns.PROGRAMME_TYPE)
    public void setProgrammeType(String programmeType) {
        this.programmeType = programmeType;
    }
    @JsonProperty(DBConstants.Columns.APPROX_PROGRAMME_DAYS)
    public String getApproxProgrammeDays() {
        return approxProgrammeDays;
    }
    @JsonProperty(DBConstants.Columns.APPROX_PROGRAMME_DAYS)
    public void setApproxProgrammeDays(String approxProgrammeDays) {
        this.approxProgrammeDays = approxProgrammeDays;
    }
    @JsonProperty(DBConstants.Columns.NO_OF_PARTICIPANTS)
    public String getApproxNumberOfParticipants() {
        return approxNumberOfParticipants;
    }
    @JsonProperty(DBConstants.Columns.NO_OF_PARTICIPANTS)
    public void setApproxNumberOfParticipants(String approxNumberOfParticipants) {
        this.approxNumberOfParticipants = approxNumberOfParticipants;
    }

    @JsonProperty(DBConstants.Columns.TYPE_OF_ROOMS)
    public String getTypesOfRoomsRequired() {
        return typesOfRoomsRequired;
    }
    @JsonProperty(DBConstants.Columns.TYPE_OF_ROOMS)
    public void setTypesOfRoomsRequired(String typesOfRoomsRequired) {
        this.typesOfRoomsRequired = typesOfRoomsRequired;
    }
    @JsonProperty(DBConstants.Columns.NO_OF_ROOMS)
    public String getApproxNumberOfRoomsRequired() {
        return approxNumberOfRoomsRequired;
    }
    @JsonProperty(DBConstants.Columns.NO_OF_ROOMS)
    public void setApproxNumberOfRoomsRequired(String approxNumberOfRoomsRequired) {
        this.approxNumberOfRoomsRequired = approxNumberOfRoomsRequired;
    }
    @JsonProperty(DBConstants.Columns.DESIRE_DATE_FROM)
    public String getDesireDateFrom() {
        return desireDateFrom;
    }
    @JsonProperty(DBConstants.Columns.DESIRE_DATE_FROM)
    public void setDesireDateFrom(String desireDateFrom) {
        this.desireDateFrom = desireDateFrom;
    }
    @JsonProperty(DBConstants.Columns.DESIRE_DATE_TO)
    public String getDesireDateTo() {
        return desireDateTo;
    }
    @JsonProperty(DBConstants.Columns.DESIRE_DATE_TO)
    public void setDesireDateTo(String desireDateTo) {
        this.desireDateTo = desireDateTo;
    }
    @JsonProperty(DBConstants.Columns.PROGRAMME_TITLE)
    public String getProgrammeTitleProgrammePurpose() {
        return programmeTitleProgrammePurpose;
    }
    @JsonProperty(DBConstants.Columns.PROGRAMME_TITLE)
    public void setProgrammeTitleProgrammePurpose(String programmeTitleProgrammePurpose) {
        this.programmeTitleProgrammePurpose = programmeTitleProgrammePurpose;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_NAME)
    public String getCoordinatorName() {
        return coordinatorName;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.COORDINATOR_NAME)
    public void setCoordinatorName(String coordinatorName) {
        this.coordinatorName = coordinatorName;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_DEPARTMENT)
    public String getCoordinatorDepartment() {
        return coordinatorDepartment;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_DEPARTMENT)
    public void setCoordinatorDepartment(String coordinatorDepartment) {
        this.coordinatorDepartment = coordinatorDepartment;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_DESIGNATION)
    public String getCoordinatorsDesignation() {
        return coordinatorsDesignation;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_DESIGNATION)
    public void setCoordinatorsDesignation(String coordinatorsDesignation) {
        this.coordinatorsDesignation = coordinatorsDesignation;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_EMAIL_ID)
    public String getCoordinatorEmailid() {
        return coordinatorEmailid;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.COORDINATOR_EMAIL_ID)
    public void setCoordinatorEmailid(String coordinatorEmailid) {
        this.coordinatorEmailid = coordinatorEmailid;
    }

    @JsonProperty(DBConstants.Columns.COORDINATOR_LANDLINE_NO)
    public String getCoordinatorLandlineNumber() {
        return coordinatorLandlineNumber;
    }

    @EncryptData
    @JsonProperty(DBConstants.Columns.COORDINATOR_LANDLINE_NO)
    public void setCoordinatorLandlineNumber(String coordinatorLandlineNumber) {
        this.coordinatorLandlineNumber = coordinatorLandlineNumber;
    }
    @JsonProperty(DBConstants.Columns.COORDINATOR_MOBILE_NO)
    public String getCoordinatorMobileNumber() {
        return coordinatorMobileNumber;
    }
    @EncryptData
    @JsonProperty(DBConstants.Columns.COORDINATOR_MOBILE_NO)
    public void setCoordinatorMobileNumber(String coordinatorMobileNumber) {
        this.coordinatorMobileNumber = coordinatorMobileNumber;
    }
    @JsonProperty(DBConstants.Columns.CONSENT_CONTENT)
    public String getConsentContent() {
        return consentContent;
    }
    @JsonProperty(DBConstants.Columns.CONSENT_CONTENT)
    public void setConsentContent(String consentContent) {
        this.consentContent = consentContent;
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
@JsonProperty(DBConstants.Columns.COMPANY_NAME)
    public String getCompanyName() {
        return companyName;
    }
    @JsonProperty(DBConstants.Columns.COMPANY_NAME)

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }
    @JsonProperty(DBConstants.Columns.ADDRESS)
    public String getAddress() {
        return address;
    }
    @JsonProperty(DBConstants.Columns.ADDRESS)
    public void setAddress(String address) {
        this.address = address;
    }
}
