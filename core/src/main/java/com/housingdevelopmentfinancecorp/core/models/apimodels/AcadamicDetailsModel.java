package com.housingdevelopmentfinancecorp.core.models.apimodels;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;

public class AcadamicDetailsModel {

    String formUrl ;

    String qualification ;
    String repId;
    String fieldstudy ;
    String institute ;
    String university ;
    String percentage ;
    String passingYear ;
    String refId;


    @JsonProperty(DBConstants.Columns.FORM_URL)
    public String getFormUrl() {
        return formUrl;
    }
    @JsonProperty(Literals.SmtpModel.FORM_URL)
    public void setFormUrl(String formUrl) {
        this.formUrl = formUrl;
    }
    @JsonProperty(DBConstants.Columns.QUALIFICATION)
    public String getQualification() {
        return qualification;
    }
    @JsonProperty(Literals.SmtpModel.QUALIFICATION)
    public void setQualification(String qualification) {
        this.qualification = qualification;
    }
    @JsonProperty(DBConstants.Columns.REF_ID)
    public String getRefId() {
        return refId;
    }
    @JsonProperty(Literals.SmtpModel.REF_ID)
    public void setRefId(String refId) {
        this.refId = refId;
    }

    @JsonProperty(DBConstants.Columns.REP_ID)
    public String getRepId() {
        return repId;
    }
    @JsonProperty(Literals.SmtpModel.REP_ID)
    public void setRepId(String repId) {
        this.repId = repId;
    }
    @JsonProperty(DBConstants.Columns.FIELD_STUDY)
    public String getFieldstudy() {
        return fieldstudy;
    }
    @JsonProperty(Literals.SmtpModel.FIELD_STUDY)
    public void setFieldstudy(String fieldstudy) {
        this.fieldstudy = fieldstudy;
    }
    @JsonProperty(DBConstants.Columns.INSTITUTE)
    public String getInstitute() {
        return institute;
    }
    @JsonProperty(Literals.SmtpModel.INSTITUTE)
    public void setInstitute(String institute) {
        this.institute = institute;
    }
    @JsonProperty(DBConstants.Columns.UNIVERSITY)
    public String getUniversity() {
        return university;
    }
    @JsonProperty(Literals.SmtpModel.UNIVERSITY)
    public void setUniversity(String university) {
        this.university = university;
    }
    @JsonProperty(DBConstants.Columns.PERCENTAGE)
    public String getPercentage() {
        return percentage;
    }
    @JsonProperty(Literals.SmtpModel.PERCENTAGE)
    public void setPercentage(String percentage) {
        this.percentage = percentage;
    }
    @JsonProperty(DBConstants.Columns.PASSING_YEAR)
    public String getPassingYear() {
        return passingYear;
    }
    @JsonProperty(Literals.SmtpModel.PASSING_YEAR)
    public void setPassingYear(String passingYear) {
        this.passingYear = passingYear;
    }
}
