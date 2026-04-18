package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Timer;
import java.util.TimerTask;
import javax.jcr.*;
import com.housingdevelopmentfinancecorp.core.config.AWSLambdaConfigService;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import org.apache.http.HttpResponse;
import org.apache.http.client.HttpClient;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.osgi.services.HttpClientBuilderFactory;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.Gson;

import com.google.gson.JsonObject;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;
import com.housingdevelopmentfinancecorp.core.services.HdfcEmailService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.OTPService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Designate(ocd = OTPServiceImpl.OTPConfig.class)
@Component(service = OTPService.class, immediate = true)
public class OTPServiceImpl implements OTPService {
	@Reference
	private ResourceHelper resourceHelper;
	@Reference
	private HttpClientBuilderFactory httpClientBuilderFactory;
	@Reference
	private HdfcConfigService hdfcConfigService;
	@Reference
	private HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;
	@Reference
	private HdfcEmailService hdfcEmailService;
	@Reference
	AWSLambdaConfigService awsLambdaConfigService;

	private List<String> otpServiceFormList = new ArrayList<>();

	private Logger logger = LoggerFactory.getLogger(this.getClass());
	String otpValidityTime;
	String otpRateLimit;
	String rateLimitTimespan;
	int invalidAttempt;
	int resendOtpTimeOutInMillisecond;
	// send
	HashMap<String, String> map = new HashMap<>();

	public Map<String, String> getMap() {

		return map;
	}

	@Override
	public void emptyOTPServiceFormList() {
		this.otpServiceFormList.clear();
	}

	public void setMap(String mobileNo, String formName) {
		this.map.put(mobileNo, formName);
		new Timer().schedule(new TimerTask() {
			@Override
			public void run() {
				map.remove(mobileNo);
			}
		}, resendOtpTimeOutInMillisecond);
	}

	@ObjectClassDefinition(name = "HDFC - OTP Configurations")
	public @interface OTPConfig {
		@AttributeDefinition(name = "OTP Validity Time", description = "OTP Validity Time")
		String otpValidityTime() default "";

		@AttributeDefinition(name = "OTP Rate Limit", description = "OTP Count per Time(Rate Limit TimeSpan)")
		String otpRateLimit() default "";

		@AttributeDefinition(name = "RateLimit TimeSpan", description = "RateLimit TimeSpan (In Minutes)")
		String rateLimitTimespan() default "10";

		@AttributeDefinition(name = "OTP Invalid Attempt Count", description = "OTP Invalid Attempt Count")
		String invalidAttempt() default "3";

		@AttributeDefinition(name = "Resend OTP Time Out In Millisecond", description = "Resend OTP Time Out In Millisecond")
		String resendOtpTimeOutInMillisecond() default "10000";
	}

	@Activate
	@Modified
	public void activate(OTPConfig otpConfig) {
		this.otpValidityTime = otpConfig.otpValidityTime();
		this.otpRateLimit = otpConfig.otpRateLimit();
		this.rateLimitTimespan = otpConfig.rateLimitTimespan();
		this.invalidAttempt = Integer.parseInt(otpConfig.invalidAttempt());
		this.resendOtpTimeOutInMillisecond = Integer.parseInt(otpConfig.resendOtpTimeOutInMillisecond());
	}

	@Override
	public List<String> getOTPFormList() {
		if (!this.otpServiceFormList.isEmpty()) {
			return this.otpServiceFormList;
		} else {
			ResourceResolver resourceResolver = null;
			List<String> secondaryMenuList = new ArrayList<>();
			try {
				resourceResolver = resourceHelper.getResourceResolver();
				Node pdfNode = resourceResolver.getResource(HdfcHomeLoanConstants.OTPFORMNAME).adaptTo(Node.class);
				Value[] secondaryMenuValue = pdfNode.getProperty(HdfcHomeLoanConstants.FORMNAME).getValues();

				for (int i = 0; i < secondaryMenuValue.length; i++) {
					secondaryMenuList.add(secondaryMenuValue[i].getString());
				}
				return secondaryMenuList;
			} catch (RuntimeException | LoginException|RepositoryException e) {
				logger.error("getOTPFormList error: {}", e.getMessage());
			}  finally {
				if (resourceResolver != null && resourceResolver.isLive()) {
					resourceResolver.close();
				}
			}
			this.otpServiceFormList.clear();
			this.otpServiceFormList = secondaryMenuList;
			return secondaryMenuList;
		}
	}



	public JsonObject sendOTPRecord(String referenceId, String errorMsg, boolean isVaild, int otpCount) {
		JsonObject responseJson = new JsonObject();
		responseJson.addProperty(Literals.OTPServiceConstants.REFERENCE_ID, referenceId);
		responseJson.addProperty("errorMsg", errorMsg);
		responseJson.addProperty("isVaild", isVaild);
		responseJson.addProperty(Literals.OTPServiceConstants.OTP_COUNT, otpCount);
		return responseJson;
	}



	public JsonObject storeDataInAws(JsonObject requestBody) {
		JsonObject updatedResponse = new JsonObject();
		try {
			HttpClientBuilder builder = httpClientBuilderFactory.newBuilder();
			RequestConfig requestConfig = RequestConfig.custom()
					.setConnectTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT)
					.setSocketTimeout(HdfcHomeLoanConstants.HTTP_CLIENT_TIMEOUT).build();
			builder.setDefaultRequestConfig(requestConfig);
			HttpClient client = builder.build();
			HttpPost post = new HttpPost(awsLambdaConfigService.amazonWebServicesUrl());
			post.addHeader(HdfcHomeLoanConstants.HEADER_CONTENT_TYPE, "application/json");
			post.addHeader(HdfcHomeLoanConstants.X_API_KEY,  awsLambdaConfigService.amazonWebServicesKey());
			post.setEntity(new StringEntity(requestBody.toString()));
			HttpResponse httpResponse = client.execute(post);
			BufferedReader br = new BufferedReader(new InputStreamReader((httpResponse.getEntity().getContent())));
			Gson gson = new Gson();
			updatedResponse = gson.fromJson(br, JsonObject.class);
			updatedResponse.addProperty(Literals.OTPServiceConstants.STATUS, true);
			if (!updatedResponse.get("errormsg").getAsString().equalsIgnoreCase(Literals.OTPServiceConstants.SUCCESS)) {
				updatedResponse.addProperty(Literals.OTPServiceConstants.STATUS, false);
			}
			return updatedResponse;
		} catch (RuntimeException | IOException e) {
			logger.error("storeDataInAws Exception: {}", e.getMessage());
		}
		return updatedResponse;
	}


	@Override
	public String getDateStringByTimeZone(String timeZone, String formatD)
			throws IllegalArgumentException, NullPointerException {
		LocalDateTime now = LocalDateTime.now();
		DateTimeFormatter format = DateTimeFormatter.ofPattern(HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT);
		String formatDateTime = "";
		if (timeZone.isEmpty()) {
			formatDateTime = now.format(format);
		} else {
			formatDateTime = now.plusMinutes(Long.parseLong(timeZone)).format(format);
		}
		return formatDateTime;
	}

	@Override
	public String getOtpValidityTime() {
		return otpValidityTime;
	}

	@Override
	public String getOtpRateLimit() {
		return otpRateLimit;
	}

	@Override
	public String getRateLimitTimespan() {
		return rateLimitTimespan;
	}

	@Override
	public int getInvalidAttempt() {
		return invalidAttempt;
	}

	@Override
	public int getResendOtpTimeOutInMillisecond() {
		return resendOtpTimeOutInMillisecond;
	}
}
