package com.housingdevelopmentfinancecorp.core.services;

import com.google.gson.JsonObject;

public interface EmailFormHelperService {

	boolean sendEmailForInvestorDesk(JsonObject requestData);

	boolean sendEmailForAnnualReports(JsonObject requestData);

	boolean sendEmailForInvestorServicesContactUS(JsonObject requestData);

	boolean sendEmailDepositTrustApplicationFrom(JsonObject requestData);

	boolean sendEmailDepositIndividualApplicationFrom(JsonObject requestData);

	boolean sendEmailDepositRecurringDepositsPlanResidents(JsonObject requestData);

	boolean sendEmailCHFContactUsHDFC(JsonObject requestData);

	boolean sendEmailCareersatHDFC(JsonObject requestData,int refNumber);

	boolean sendEmailHTParekhMargToClient(JsonObject requestData);

	boolean sendEmailHTParekhMargToUser(JsonObject requestData);

	boolean sendEmailHDFCDirectSellingAgent(JsonObject requestData);

	boolean sendEmailServiceRequests(JsonObject requestData);

	boolean sendEmailApplyNow(JsonObject requestData,int refNumber);
}
