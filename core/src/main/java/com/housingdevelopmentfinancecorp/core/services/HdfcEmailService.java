package com.housingdevelopmentfinancecorp.core.services;

import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;

/**
 * @author Naresh.Gounder
 */

public interface HdfcEmailService {

	String getUserName();

	String getPort();

	boolean sendEmail(String emailAddress, String subject, String html, String base64Data, String attachementType,
			String fileName, String ccEmailId, String bccEmail);

	boolean sendEmailForHTParekhForm(String emailAddress, String subject, String html, String ccEmailId,
			String bccEmail);

	void sendEmailOnAPIException(String apiName, String frontEndRequestData, String apiRequest, String apiResponse,
			String exception, String cc, String subject, String bccEmail);

    boolean validEmailRequest(String apiName, String formName, String email, String mobileNo) throws ServiceException;

   }
