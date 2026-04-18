package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

public interface OTPService {
	String BAD_REQUEST = "Bad Request";
	String TOO_MANY_ATTEMPTS = "Too Many Attempts";
	String EXPIRED = "OTP Expired";
	String VERIFIED = "Verified";
	String ACTIVE = "Active";
	String INVAILD_OTP = "Invalid OTP";

	List<String> getOTPFormList();

	String getDateStringByTimeZone(String timeZone, String formatD)
			throws IllegalArgumentException, NullPointerException;

	String getOtpValidityTime();

	String getOtpRateLimit();

	String getRateLimitTimespan();

	int getInvalidAttempt();

	int getResendOtpTimeOutInMillisecond();
	void emptyOTPServiceFormList();
}
