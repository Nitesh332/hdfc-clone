package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;

public class WorkExpModel {

    String formUrl ;
    String repId;
    String companyName ;
    String designation ;
    String fromMonth ;
    String fromYear ;
    String toMonth ;
    String toYear ;
    String industry ;
    String ctc ;
    String jobDesc ;
    String refId;
    String currentCompany;
    @JsonProperty(DBConstants.Columns.CURRENT_COMPANY)
    public String getCurrentCompany() {
        return currentCompany;
    }
    @JsonProperty(Literals.SmtpModel.CURRENT_COMPANY)
    public void setCurrentCompany(String currentCompany) {
        this.currentCompany = currentCompany;
    }

    @JsonProperty(DBConstants.Columns.FORM_URL)
    public String getFormUrl() {
        return formUrl;
    }
    @JsonProperty(Literals.SmtpModel.FORM_URL)
    public void setFormUrl(String formUrl) {
        this.formUrl = formUrl;
    }
    @JsonProperty(DBConstants.Columns.REP_ID)
    public String getRepId() {
        return repId;
    }
    @JsonProperty(Literals.SmtpModel.REP_ID)
    public void setRepId(String repId) {
        this.repId = repId;
    }
    @JsonProperty(DBConstants.Columns.COMPANY_NAME)
    public String getCompanyName() {
        return companyName;
    }
    @JsonProperty(Literals.SmtpModel.COMPANY_NAME)
    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }
    @JsonProperty(DBConstants.Columns.DESIGNATION)
    public String getDesignation() {
        return designation;
    }
    @JsonProperty(Literals.SmtpModel.DESIGNATION)
    public void setDesignation(String designation) {
        this.designation = designation;
    }
    @JsonProperty(DBConstants.Columns.FROM_MONTH)
    public String getFromMonth() {
        return fromMonth;
    }
    @JsonProperty(Literals.SmtpModel.FROM_MONTH)
    public void setFromMonth(String fromMonth) {
        this.fromMonth = fromMonth;
    }
    @JsonProperty(DBConstants.Columns.FROM_YEAR)
    public String getFromYear() {
        return fromYear;
    }
    @JsonProperty(Literals.SmtpModel.FROM_YEAR)
    public void setFromYear(String fromYear) {
        this.fromYear = fromYear;
    }
    @JsonProperty(DBConstants.Columns.TO_MONTH)
    public String getToMonth() {
        return toMonth;
    }
    @JsonProperty(Literals.SmtpModel.TO_MONTH)
    public void setToMonth(String toMonth) {
        this.toMonth = toMonth;
    }
    @JsonProperty(DBConstants.Columns.TO_YEAR)
    public String getToYear() {
        return toYear;
    }
    @JsonProperty(Literals.SmtpModel.TO_YEAR)
    public void setToYear(String toYear) {
        this.toYear = toYear;
    }
    @JsonProperty(DBConstants.Columns.INDUSTRY)
    public String getIndustry() {
        return industry;
    }
    @JsonProperty(Literals.SmtpModel.INDUSTRY)
    public void setIndustry(String industry) {
        this.industry = industry;
    }
    @JsonProperty(DBConstants.Columns.CTC)
    public String getCtc() {
        return ctc;
    }
    @JsonProperty(Literals.SmtpModel.CTC)
    public void setCtc(String ctc) {
        this.ctc = ctc;
    }
    @JsonProperty(DBConstants.Columns.JOB_DESCRIPTION)
    public String getJobDesc() {
        return jobDesc;
    }
    @JsonProperty(Literals.SmtpModel.JOB_DESCRIPTION)
    public void setJobDesc(String jobDesc) {
        this.jobDesc = jobDesc;
    }
    @JsonProperty(DBConstants.Columns.REF_ID)
    public String getRefId() {
        return refId;
    }
    @JsonProperty(Literals.SmtpModel.REF_ID)
    public void setRefId(String refId) {
        this.refId = refId;
    }

}

