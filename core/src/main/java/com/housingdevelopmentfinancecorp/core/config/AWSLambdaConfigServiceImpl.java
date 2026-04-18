package com.housingdevelopmentfinancecorp.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = AWSLambdaConfigServiceImpl.Config.class)
@Component(service = AWSLambdaConfigService.class)
public class AWSLambdaConfigServiceImpl implements AWSLambdaConfigService {
	@ObjectClassDefinition(name = "HDFC AWS Lambda Configurations", description = "HDFC LTD/HDFC BANK  AWS Lambda Configurations")
	public @interface Config {
		@AttributeDefinition(name = "HDFC AWS Bank Lambda URL", description = "HDFC Bank Lambda URL")
		String awsLambdaBankUrl();

		@AttributeDefinition(name = "HDFC AWS LTD URL", description = "HDFC LTD Lambda URL")
		String awsLambdaLTDUrl();

		@AttributeDefinition(name = "HDFC AWS LTD Lambda key", description = "HDFC LTD Lambda key")
		String awsLambdaLTDkey();

		@AttributeDefinition(name = "HDFC AWS Bank Lambda key", description = "HDFC Bank Lambda key")
		String awsLambdaBankKey();

		@AttributeDefinition(name = "HDFC AWS Lambda", description = "HDFC AWS Lambda")
		boolean awsLambdaCheck();
	}

	boolean key;
	private String hdfcLTDUrl;
	private String hdfcLTDKey;
	private String hdfcBankUrl;
	private String hdfcBankKey;

	@Activate
	@Modified
	private void activate(Config awsLambdaConfig) {
		this.hdfcLTDUrl = awsLambdaConfig.awsLambdaLTDUrl();
		this.hdfcLTDKey = awsLambdaConfig.awsLambdaLTDkey();
		this.hdfcBankUrl = awsLambdaConfig.awsLambdaBankUrl();
		this.hdfcBankKey = awsLambdaConfig.awsLambdaBankKey();
		this.key = awsLambdaConfig.awsLambdaCheck();
	}

	@Override
	public String amazonWebServicesKey() {
		return hdfcLTDKey;
	}

	@Override
	public String amazonWebServicesUrl() {
		return hdfcLTDUrl;
	}

	@Override
	public String amazonBankWebServicesKey() {
		return hdfcBankKey;
	}

	@Override
	public String amazonBankWebServicesUrl() {
		return hdfcBankUrl;
	}
}
