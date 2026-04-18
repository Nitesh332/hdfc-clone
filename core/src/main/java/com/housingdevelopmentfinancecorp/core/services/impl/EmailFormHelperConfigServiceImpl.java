package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.HashMap;
import java.util.Map;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import com.housingdevelopmentfinancecorp.core.services.EmailFormHelperConfigService;

@Designate(ocd = EmailFormHelperConfigServiceImpl.Config.class)
@Component(service = EmailFormHelperConfigService.class, immediate = true)
public class EmailFormHelperConfigServiceImpl implements EmailFormHelperConfigService {
	private Map<String, String> hdfcConfig = new HashMap<>();

	@Override
	public Map<String, String> getHdfcConfig() {
		return hdfcConfig;
	}

	@ObjectClassDefinition(name = "HDFC - Email Helper Authoring Configurations")
	public static @interface Config {
		@AttributeDefinition(name = "InvestorDesk Subject", description = "Change the EmailForInvestorDesk here if required")
		public String investorDeskSubject() default "";

		@AttributeDefinition(name = "InvestorDesk TO", description = "Change the EmailForInvestorDesk To  here if required")
		public String investorDesktoEmailIDs() default "";

		@AttributeDefinition(name = "InvestorDesk CC", description = "Change the EmailForInvestorDesk CC  here if required")
		public String investorDeskCCEmailIDs() default "";

		@AttributeDefinition(name = "InvestorDesk BCC ", description = "Change the EmailForInvestorDesk BCC here if required")
		public String investorDeskBCCEmailIDs() default "";

		@AttributeDefinition(name = "InvestorDesk Declaration ", description = "Change the EmailForInvestorDesk Declaration here if required")
		public String investorDeskDeclarations() default "";

		@AttributeDefinition(name = "AnnualReports Subject", description = "Change the EmailForAnnualReports here if required")
		public String annualReportsSubject() default "";

		@AttributeDefinition(name = "AnnualReports TO", description = "Change the EmailForAnnualReports To  here if required")
		public String annualReportstoEmailIDs() default "";

		@AttributeDefinition(name = "AnnualReports CC", description = "Change the EmailForAnnualReports CC  here if required")
		public String annualReportsCCEmailIDs() default "";

		@AttributeDefinition(name = "AnnualReports BCC ", description = "Change the EmailForAnnualReports BCC here if required")
		public String annualReportsBCCEmailIDs() default "";

		@AttributeDefinition(name = "annualReports Declaration ", description = "Change the annualReports Declaration here if required")
		public String annualReportsDeclarations() default "";

		@AttributeDefinition(name = "InvestorServicesContactUS Subject", description = "Change the EmailForInvestorServicesContactUS here if required")
		public String investorServicesContactUSSubject() default "";

		@AttributeDefinition(name = "InvestorServicesContactUS TO", description = "Change the EmailForInvestorServicesContactUS To  here if required")
		public String investorServicesContactUStoEmailIDs() default "";

		@AttributeDefinition(name = "InvestorServicesContactUS CC", description = "Change the EmailForInvestorServicesContactUS CC  here if required")
		public String investorServicesContactUSCCEmailIDs() default "";

		@AttributeDefinition(name = "InvestorServicesContactUS BCC ", description = "Change the EmailForInvestorServicesContactUS BCC here if required")
		public String investorServicesContactUSBCCEmailIDs() default "";

		@AttributeDefinition(name = "InvestorServicesContactUS Declaration ", description = "Change the InvestorServicesContactUS Declaration here if required")
		public String investorServicesContactUSDeclarations() default "";

		@AttributeDefinition(name = "DepoitesTrustApplicationFrom Subject", description = "Change the EmailForDepoitesTrustApplicationFrom here if required")
		public String depoitesTrustApplicationFromSubject() default "";

		@AttributeDefinition(name = "DepoitesTrustApplicationFrom TO", description = "Change the EmailForDepoitesTrustApplicationFrom To  here if required")
		public String depoitesTrustApplicationFromtoEmailIDs() default "";

		@AttributeDefinition(name = "DepoitesTrustApplicationFrom CC", description = "Change the EmailForDepoitesTrustApplicationFrom CC  here if required")
		public String depoitesTrustApplicationFromCCEmailIDs() default "";

		@AttributeDefinition(name = "DepoitesTrustApplicationFrom BCC ", description = "Change the EmailForDepoitesTrustApplicationFrom BCC here if required")
		public String depoitesTrustApplicationFromBCCEmailIDs() default "";

		@AttributeDefinition(name = "DepoitesTrustApplicationFrom Declaration ", description = "Change the DepoitesTrustApplicationFrom Declaration here if required")
		public String depoitesTrustApplicationFromDeclarations() default "";

		@AttributeDefinition(name = "DepoitesIndividualApplicationFrom Subject", description = "Change the EmailForDepoitesIndividualApplicationFrom here if required")
		public String depoitesIndividualApplicationFromSubject() default "";

		@AttributeDefinition(name = "DepoitesIndividualApplicationFrom TO", description = "Change the EmailForDepoitesIndividualApplicationFrom To  here if required")
		public String depoitesIndividualApplicationFromtoEmailIDs() default "";

		@AttributeDefinition(name = "DepoitesIndividualApplicationFrom CC", description = "Change the EmailForDepoitesIndividualApplicationFrom CC  here if required")
		public String depoitesIndividualApplicationFromCCEmailIDs() default "";

		@AttributeDefinition(name = "DepoitesIndividualApplicationFrom BCC ", description = "Change the EmailForDepoitesIndividualApplicationFrom BCC here if required")
		public String depoitesIndividualApplicationFromBCCEmailIDs() default "";

		@AttributeDefinition(name = "DepoitesIndividualApplicationFrom Declaration ", description = "Change the DepoitesIndividualApplicationFrom Declaration here if required")
		public String depoitesIndividualApplicationFromDeclarations() default "";

		@AttributeDefinition(name = "DepositsRecurringDepositsPlanResidents Subject", description = "Change the EmailForDepositsRecurringDepositsPlanResidents here if required")
		public String depositsRecurringDepositsPlanResidentsSubject() default "";

		@AttributeDefinition(name = "DepositsRecurringDepositsPlanResidents TO", description = "Change the EmailForDepositsRecurringDepositsPlanResidents To  here if required")
		public String depositsRecurringDepositsPlanResidentstoEmailIDs() default "";

		@AttributeDefinition(name = "DepositsRecurringDepositsPlanResidents CC", description = "Change the EmailForDepositsRecurringDepositsPlanResidents CC  here if required")
		public String depositsRecurringDepositsPlanResidentsCCEmailIDs() default "";

		@AttributeDefinition(name = "DepositsRecurringDepositsPlanResidents BCC ", description = "Change the EmailForDepositsRecurringDepositsPlanResidents BCC here if required")
		public String depositsRecurringDepositsPlanResidentsBCCEmailIDs() default "";

		@AttributeDefinition(name = "DepositsRecurringDepositsPlanResidents Declaration ", description = "Change the DepositsRecurringDepositsPlanResidents Declaration here if required")
		public String depositsRecurringDepositsPlanResidentsDeclarations() default "";

		@AttributeDefinition(name = "SendEmailCHFContactUsHDFChere Subject", description = "Change the EmailForSendEmailCHFContactUsHDFChere if required")
		public String sendEmailCHFContactUsHDFCSubject() default "";

		@AttributeDefinition(name = "SendEmailCHFContactUsHDFChere TO", description = "Change the EmailForSendEmailCHFContactUsHDFChere To  here if required")
		public String sendEmailCHFContactUsHDFCtoEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailCHFContactUsHDFChere CC", description = "Change the EmailForSendEmailCHFContactUsHDFChere CC  here if required")
		public String sendEmailCHFContactUsHDFCCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailCHFContactUsHDFChere BCC ", description = "Change the EmailForSendEmailCHFContactUsHDFChere BCC here if required")
		public String sendEmailCHFContactUsHDFCBCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailCHFContactUsHDFChere Declaration ", description = "Change the SendEmailCHFContactUsHDFChere Declaration here if required")
		public String sendEmailCHFContactUsHDFChereDeclarations() default "";

		@AttributeDefinition(name = "SendEmailCHFContactUsHDFChereNRI Declaration ", description = "Change the SendEmailCHFContactUsHDFChereNRI Declaration here if required")
		public String sendEmailCHFContactUsHDFChereNRIDeclarations() default "";

		@AttributeDefinition(name = "SendEmailCareersatHDFC Subject", description = "Change the EmailForSendEmailCareersatHDFC here if required")
		public String sendEmailCareersatHDFCSubject() default "";

		@AttributeDefinition(name = "SendEmailCareersatHDFC TO", description = "Change the EmailForSendEmailCareersatHDFC To  here if required")
		public String sendEmailCareersatHDFCtoEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailCareersatHDFC CC", description = "Change the EmailForSendEmailCareersatHDFC CC  here if required")
		public String sendEmailCareersatHDFCCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailCareersatHDFC BCC ", description = "Change the EmailForSendEmailCareersatHDFC BCC here if required")
		public String sendEmailCareersatHDFCBCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailCareersatHDFC Declaration ", description = "Change the SendEmailCareersatHDFC Declaration here if required")
		public String sendEmailCareersatHDFCDeclarations() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMarg Subject", description = "Change the SendEmailHTParekhMarg here if required")
		public String sendEmailHTParekhMargSubject() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMarg TO", description = "Change the SendEmailHTParekhMarg To  here if required")
		public String sendEmailHTParekhMargtoEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMarg CC", description = "Change the SendEmailHTParekhMarg CC  here if required")
		public String sendEmailHTParekhMargCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMarg BCC ", description = "Change the SendEmailHTParekhMarg BCC here if required")
		public String sendEmailHTParekhMargBCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMarg Declaration ", description = "Change the SendEmailHTParekhMarg Declaration here if required")
		public String sendEmailHTParekhMargDeclarations() default "";

		@AttributeDefinition(name = "SendEmailHDFCDirectSellingAgent Subject", description = "Change the EmailForSendEmailHDFCDirectSellingAgent here if required")
		public String sendEmailHDFCDirectSellingAgentSubject() default "";

		@AttributeDefinition(name = "SendEmailHDFCDirectSellingAgent TO", description = "Change the EmailForSendEmailHDFCDirectSellingAgent To  here if required")
		public String sendEmailHDFCDirectSellingAgenttoEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHDFCDirectSellingAgent CC", description = "Change the EmailForSendEmailHDFCDirectSellingAgent CC  here if required")
		public String sendEmailHDFCDirectSellingAgentCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHDFCDirectSellingAgent BCC ", description = "Change the EmailForSendEmailHDFCDirectSellingAgent here if required")
		public String sendEmailHDFCDirectSellingAgentBCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHDFCDirectSellingAgent Declaration ", description = "Change the SendEmailHDFCDirectSellingAgent Declaration here if required")
		public String sendEmailHDFCDirectSellingAgentDeclarations() default "";

		@AttributeDefinition(name = "EmailForSendEmailServiceRequests Subject", description = "Change the EmailForSendEmailServiceRequests here if required")
		public String sendEmailServiceRequestsSubject() default "";

		@AttributeDefinition(name = "EmailForSendEmailServiceRequests TO", description = "Change the EmailForSendEmailServiceRequests To  here if required")
		public String sendEmailServiceRequeststoEmailIDs() default "";

		@AttributeDefinition(name = "EmailForSendEmailServiceRequests CC", description = "Change the EmailForSendEmailServiceRequests CC  here if required")
		public String sendEmailServiceRequestsCCEmailIDs() default "";

		@AttributeDefinition(name = "EmailForSendEmailServiceRequests BCC ", description = "Change the EmailForSendEmailServiceRequests  BCC here if required")
		public String sendEmailServiceRequestsBCCEmailIDs() default "";

		@AttributeDefinition(name = "EmailForSendEmailServiceRequests Declaration ", description = "Change the EmailForSendEmailServiceRequests Declaration here if required")
		public String sendEmailServiceRequestsDeclarations() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMargToUser Subject", description = "Change the SendEmailHTParekhMargToUser here if required")
		public String sendEmailHTParekhMargToUserSubject() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMargToUser TO", description = "Change the SendEmailHTParekhMargToUser To  here if required")
		public String sendEmailHTParekhMargToUsertoEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMargToUser CC", description = "Change the SendEmailHTParekhMargToUser CC  here if required")
		public String sendEmailHTParekhMargToUserCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMargToUser BCC ", description = "Change the SendEmailHTParekhMargToUser  BCC here if required")
		public String sendEmailHTParekhMargToUserBCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailHTParekhMargToUser Declaration ", description = "Change the SendEmailHTParekhMargToUser Declaration here if required")
		public String sendEmailHTParekhMargToUserDeclarations() default "";

		@AttributeDefinition(name = "SendEmailApplyNow Subject", description = "Change the SendEmailApplyNow here if required")
		public String sendEmailApplyNowSubject() default "";

		@AttributeDefinition(name = "SendEmailApplyNow TO", description = "Change the SendEmailApplyNow To  here if required")
		public String sendEmailApplyNowtoEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailApplyNow CC", description = "Change the SendEmailApplyNow CC  here if required")
		public String sendEmailApplyNowCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailApplyNow BCC ", description = "Change the SendEmailApplyNow  BCC here if required")
		public String sendEmailApplyNowBCCEmailIDs() default "";

		@AttributeDefinition(name = "SendEmailApplyNow Declaration ", description = "Change the SendEmailApplyNow Declaration here if required")
		public String sendEmailApplyNowDeclarations() default "";
	}

	@Activate
	@Modified
	public void activate(EmailFormHelperConfigServiceImpl.Config config) {
		hdfcConfig.put("investorDeskSubject", config.investorDeskSubject());
		hdfcConfig.put("investorDeskToEmailIDs", config.investorDesktoEmailIDs());
		hdfcConfig.put("investorDeskCCEmailIDs", config.investorDeskCCEmailIDs());
		hdfcConfig.put("investorDeskBCCEmailIDs", config.investorDeskBCCEmailIDs());
		hdfcConfig.put("investorDeskDeclarations", config.investorDeskDeclarations());

		hdfcConfig.put("annualReportsSubject", config.annualReportsSubject());
		hdfcConfig.put("annualReportsToEmailIDs", config.annualReportstoEmailIDs());
		hdfcConfig.put("annualReportsCCEmailIDs", config.annualReportsCCEmailIDs());
		hdfcConfig.put("annualReportsBCCEmailIDs", config.annualReportsBCCEmailIDs());
		hdfcConfig.put("annualReportsDeclarations", config.annualReportsDeclarations());

		hdfcConfig.put("investorServicesSubject", config.investorServicesContactUSSubject());
		hdfcConfig.put("investorServicesToEmailIDs", config.investorServicesContactUStoEmailIDs());
		hdfcConfig.put("investorServicesCCEmailIDs", config.investorServicesContactUSCCEmailIDs());
		hdfcConfig.put("investorServicesBCCEmailIDs", config.investorServicesContactUSBCCEmailIDs());
		hdfcConfig.put("investorServicesDeclarations", config.investorServicesContactUSDeclarations());

		hdfcConfig.put("depoitesTrustApplicationFromSubject", config.depoitesTrustApplicationFromSubject());
		hdfcConfig.put("depoitesTrustApplicationFromToEmailIDs", config.depoitesTrustApplicationFromtoEmailIDs());
		hdfcConfig.put("depoitesTrustApplicationFromCCEmailIDs", config.depoitesTrustApplicationFromCCEmailIDs());
		hdfcConfig.put("depoitesTrustApplicationFromBCCEmailIDs", config.depoitesTrustApplicationFromBCCEmailIDs());
		hdfcConfig.put("depoitesTrustApplicationFromDeclarations", config.depoitesTrustApplicationFromDeclarations());

		hdfcConfig.put("depoitesIndividualApplicationFromFromSubject",
				config.depoitesIndividualApplicationFromSubject());
		hdfcConfig.put("depoitesIndividualApplicationFromFromToEmailIDs",
				config.depoitesIndividualApplicationFromtoEmailIDs());
		hdfcConfig.put("depoitesIndividualApplicationFromCCEmailIDs",
				config.depoitesIndividualApplicationFromCCEmailIDs());
		hdfcConfig.put("depoitesIndividualApplicationFromBCCEmailIDs",
				config.depoitesIndividualApplicationFromBCCEmailIDs());
		hdfcConfig.put("depoitesIndividualApplicationFromDeclarations",
				config.depoitesIndividualApplicationFromDeclarations());

		hdfcConfig.put("depositsRecurringDepositsPlanResidentsSubject",
				config.depositsRecurringDepositsPlanResidentsSubject());
		hdfcConfig.put("depositsRecurringDepositsPlanResidentsToEmailIDs",
				config.depositsRecurringDepositsPlanResidentstoEmailIDs());
		hdfcConfig.put("depositsRecurringDepositsPlanResidentsCCEmailIDs",
				config.depositsRecurringDepositsPlanResidentsCCEmailIDs());
		hdfcConfig.put("depositsRecurringDepositsPlanResidentsBCCEmailIDs",
				config.depositsRecurringDepositsPlanResidentsBCCEmailIDs());
		hdfcConfig.put("depositsRecurringDepositsPlanResidentsDeclarations",
				config.depositsRecurringDepositsPlanResidentsDeclarations());

		hdfcConfig.put("sendEmailCHFContactUsHDFCSubject", config.sendEmailCHFContactUsHDFCSubject());
		hdfcConfig.put("sendEmailCHFContactUsHDFCtoEmailIDs", config.sendEmailCHFContactUsHDFCtoEmailIDs());
		hdfcConfig.put("sendEmailCHFContactUsHDFCCCEmailIDs", config.sendEmailCHFContactUsHDFCCCEmailIDs());
		hdfcConfig.put("sendEmailCHFContactUsHDFCBCCEmailIDs", config.sendEmailCHFContactUsHDFCBCCEmailIDs());
		hdfcConfig.put("sendEmailCHFContactUsHDFCDeclarations", config.sendEmailCHFContactUsHDFChereDeclarations());
		hdfcConfig.put("sendEmailCHFContactUsHDFCNRIDeclarations",
				config.sendEmailCHFContactUsHDFChereNRIDeclarations());

		hdfcConfig.put("sendEmailCareersatHDFCSubject", config.sendEmailCareersatHDFCSubject());
		hdfcConfig.put("sendEmailCareersatHDFCtoEmailIDs", config.sendEmailCareersatHDFCtoEmailIDs());
		hdfcConfig.put("sendEmailCareersatHDFCCCEmailIDs", config.sendEmailCareersatHDFCCCEmailIDs());
		hdfcConfig.put("sendEmailCareersatHDFCBCCEmailIDs", config.sendEmailCareersatHDFCBCCEmailIDs());
		hdfcConfig.put("sendEmailCareersatHDFCDeclarations", config.sendEmailCareersatHDFCDeclarations());

		hdfcConfig.put("sendEmailHTParekhMargSubject", config.sendEmailHTParekhMargSubject());
		hdfcConfig.put("sendEmailHTParekhMargtoEmailIDs", config.sendEmailHTParekhMargtoEmailIDs());
		hdfcConfig.put("sendEmailHTParekhMargCCEmailIDs", config.sendEmailHTParekhMargCCEmailIDs());
		hdfcConfig.put("sendEmailHTParekhMargBCCEmailIDs", config.sendEmailHTParekhMargBCCEmailIDs());
		hdfcConfig.put("sendEmailHTParekhMargDeclarations", config.sendEmailHTParekhMargDeclarations());

		hdfcConfig.put("sendEmailHDFCDirectSellingAgentSubject", config.sendEmailHDFCDirectSellingAgentSubject());
		hdfcConfig.put("sendEmailHDFCDirectSellingAgenttoEmailIDs", config.sendEmailHDFCDirectSellingAgenttoEmailIDs());
		hdfcConfig.put("sendEmailHDFCDirectSellingAgentCCEmailIDs", config.sendEmailHDFCDirectSellingAgentCCEmailIDs());
		hdfcConfig.put("sendEmailHDFCDirectSellingAgentBCCEmailIDs",
				config.sendEmailHDFCDirectSellingAgentBCCEmailIDs());
		hdfcConfig.put("sendEmailHDFCDirectSellingAgentDeclarations",
				config.sendEmailHDFCDirectSellingAgentDeclarations());

		hdfcConfig.put("sendEmailServiceRequestsSubject", config.sendEmailServiceRequestsSubject());
		hdfcConfig.put("sendEmailServiceRequeststoEmailIDs", config.sendEmailServiceRequeststoEmailIDs());
		hdfcConfig.put("sendEmailServiceRequestsCCEmailIDs", config.sendEmailServiceRequestsCCEmailIDs());
		hdfcConfig.put("sendEmailServiceRequestsBCCEmailIDs", config.sendEmailServiceRequestsBCCEmailIDs());
		hdfcConfig.put("sendEmailServiceRequestsDeclarations", config.sendEmailServiceRequestsDeclarations());

		hdfcConfig.put("sendEmailHTParekhMargToUserSubject", config.sendEmailHTParekhMargToUserSubject());
		hdfcConfig.put("sendEmailHTParekhMargToUsertoEmailIDs", config.sendEmailHTParekhMargToUsertoEmailIDs());
		hdfcConfig.put("sendEmailHTParekhMargToUserCCEmailIDs", config.sendEmailHTParekhMargToUserCCEmailIDs());
		hdfcConfig.put("sendEmailHTParekhMargToUserBCCEmailIDs", config.sendEmailHTParekhMargToUserBCCEmailIDs());
		hdfcConfig.put("sendEmailHTParekhMargToUserDeclarations", config.sendEmailHTParekhMargToUserDeclarations());

		hdfcConfig.put("sendEmailApplyNowSubject", config.sendEmailApplyNowSubject());
		hdfcConfig.put("sendEmailApplyNowtoEmailIDs", config.sendEmailApplyNowtoEmailIDs());
		hdfcConfig.put("sendEmailApplyNowCCEmailIDs", config.sendEmailApplyNowCCEmailIDs());
		hdfcConfig.put("sendEmailApplyNowBCCEmailIDs", config.sendEmailApplyNowBCCEmailIDs());
		hdfcConfig.put("sendEmailApplyNowDeclarations", config.sendEmailApplyNowDeclarations());
	}
}
