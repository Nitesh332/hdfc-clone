package com.housingdevelopmentfinancecorp.core.services.impl;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.UnsupportedEncodingException;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.*;

import javax.activation.DataHandler;
import javax.mail.*;
import javax.mail.internet.*;
import javax.mail.util.ByteArrayDataSource;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
import com.housingdevelopmentfinancecorp.core.services.HDFCCommonService;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.mail.EmailConstants;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.HdfcEmailService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;

@Designate(ocd = HdfcEmailServiceImpl.HdfcEmailConfig.class)
@Component(service = HdfcEmailService.class, immediate = true)
public class HdfcEmailServiceImpl implements HdfcEmailService {

	private final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	HDFCCommonService hdfcCommonService;


	String hostName;
	String userName;
	String password;
	String port;
	String mailServer;
	String fromEmailId;
	String bccEmailId;
	String bccEmailIdForApiException;
	String emailRateLimit;

	@ObjectClassDefinition(name = "Send Email Configurations")
	public @interface HdfcEmailConfig {

		@AttributeDefinition(name = "Host Name", description = "Host Name Required")
		public String hostName() default "";

		@AttributeDefinition(name = "User Name", description = "User Name Required")
		public String userName() default "";

		@AttributeDefinition(name = "Password", description = "Password Required")
		public String password() default "";

		@AttributeDefinition(name = "Port", description = "port required")
		public String port() default "";

		@AttributeDefinition(name = "Mail Server", description = "Mail Server Required")
		public String mailServer() default "";

		@AttributeDefinition(name = "From Email Id", description = "From Email Id Address Required")
		public String fromEmailId() default "";

		@AttributeDefinition(name = "Bcc Email Id", description = "Bcc Email Id Address Required")
		public String bccEmailId() default "";

		@AttributeDefinition(name = "Bcc Email Id for API Exception", description = "Bcc Email Id Address Required for API Exception")
		public String bccEmailIdForApiException() default "";
		@AttributeDefinition(name = "Email RateLimit TimeSpan", description = "Email RateLimit TimeSpan (In Minutes)")
		String rateLimitTimespan() default "1";
	}

	@Activate
	@Modified
	public void activate(HdfcEmailConfig hdfcEmailConfig) {
		this.hostName = hdfcEmailConfig.hostName();
		this.userName = hdfcEmailConfig.userName();
		this.password = hdfcEmailConfig.password();
		this.port = hdfcEmailConfig.port();
		this.mailServer = hdfcEmailConfig.mailServer();
		this.fromEmailId = hdfcEmailConfig.fromEmailId();
		this.bccEmailId = hdfcEmailConfig.bccEmailId();
		this.bccEmailIdForApiException = hdfcEmailConfig.bccEmailIdForApiException();
		this.emailRateLimit = hdfcEmailConfig.rateLimitTimespan();
	}

	public String getUserName() {
		return userName;
	}

	public String getPort() {
		return port;
	}

	@Override
	public boolean sendEmail(String toEmailId, String subject, String bodyHtml, String base64Data,
			String attachementType, String fileName, String ccEmailId, String bccEmail) {

		logger.debug("send mail method starts:");
		logger.info("send mail method starts:");
		boolean emailSentSuccessfully = true;
		Properties properties = System.getProperties();
		if (hostName.contains("gmail")) {
			properties.put("mail.smtp.starttls.enable", "true");
		}
		properties.put(EmailConstants.MAIL_HOST, hostName);
		properties.put(EmailConstants.MAIL_SMTP_USER, userName);
		properties.put(EmailConstants.MAIL_SMTP_PASSWORD, password);
		properties.put(EmailConstants.MAIL_PORT, port);
		properties.put(EmailConstants.MAIL_SMTP_AUTH, "true");

		Session session = Session.getInstance(properties, new javax.mail.Authenticator() {
			@Override
			protected PasswordAuthentication getPasswordAuthentication() {
				return new PasswordAuthentication(userName, password);
			}
		});

		MimeMessage message = new MimeMessage(session);

		try {
			message.setFrom(new InternetAddress(fromEmailId));

			List<String> bccList = new ArrayList<>();
			String bccMail = "";
			if (!bccEmailId.isEmpty()) {

				bccMail = bccEmailId + "," + bccEmail;
			} else {
				bccMail = bccEmail;
			}
			if (StringUtils.isNotBlank(bccMail)) {

				if (bccMail.contains(",")) {
					String[] bccEmailArr = bccMail.split(",");
					bccList = Arrays.asList(bccEmailArr);
				} else {
					bccList.add(bccMail);
				}
			}
			List<String> ccList = new ArrayList<>();
			if (StringUtils.isNotBlank(ccEmailId)) {
				if (ccEmailId.contains(",")) {
					String[] ccEmailArr = ccEmailId.split(",");
					ccList = Arrays.asList(ccEmailArr);
				} else {
					ccList.add(ccEmailId);
				}
			}

			if (!ccList.isEmpty()) {
				InternetAddress[] ccAddress = new InternetAddress[ccList.size()];
				for (int i = 0; i < ccList.size(); i++) {
					ccAddress[i] = new InternetAddress(ccList.get(i));
				}
				for (int i = 0; i < ccAddress.length; i++) {
					message.addRecipient(Message.RecipientType.CC, ccAddress[i]);
				}
			}

			InternetAddress[] bccAddress = new InternetAddress[bccList.size()];
			for (int i = 0; i < bccList.size(); i++) {
				bccAddress[i] = new InternetAddress(bccList.get(i));
			}
			for (int i = 0; i < bccAddress.length; i++) {
				message.addRecipient(Message.RecipientType.BCC, bccAddress[i]);
			}
			message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmailId));
			message.setSubject(subject);
			message.setSentDate(new Date());

			Multipart multipart = new MimeMultipart("alternative");

			MimeBodyPart bodyMsgPart = new MimeBodyPart();
			bodyMsgPart.setContent(bodyHtml, Literals.Response.TEXT_HTML_CHARSET);
			multipart.addBodyPart(bodyMsgPart);

			if (StringUtils.isNotBlank(base64Data) && StringUtils.isNotBlank(attachementType)
					&& StringUtils.isNotBlank(fileName)) {

				byte[] decodedBytes = Base64.getDecoder().decode(base64Data);
				InputStream arrayInputStream = new ByteArrayInputStream(decodedBytes);
				MimeBodyPart attachmentPart = new MimeBodyPart();
				ByteArrayDataSource ds = new ByteArrayDataSource(arrayInputStream, attachementType);
				attachmentPart.setDataHandler(new DataHandler(ds));
				attachmentPart.setFileName(fileName);
				multipart.addBodyPart(attachmentPart);
			}

			message.setContent(multipart);
			message.saveChanges();
			logger.info(Literals.Response.START_HTTP_CALL_SMTP_TIME, Calendar.getInstance().getTime());
			Transport transport = session.getTransport(mailServer);
			transport.connect(hostName, Integer.parseInt(port), userName, password);
			transport.sendMessage(message, message.getAllRecipients());
			logger.info(Literals.Response.END_HTTP_CALL_SMTP_TIME, Calendar.getInstance().getTime());
			transport.close();
		} catch (RuntimeException|MessagingException|IOException ex) {
			emailSentSuccessfully = false;
			hdfcHomeLoanLoggerService.loggerException(ex);
		}
		logger.debug("Email Sent Status - {}", emailSentSuccessfully);
		return emailSentSuccessfully;
	}

	@Override
	public boolean sendEmailForHTParekhForm(String toEmailId, String subject, String html, String ccEmailId,
			String bccEmail) {

		boolean emailSentSuccessfully = true;
		Properties properties = System.getProperties();
		if (hostName.contains("gmail")) {
			properties.put("mail.smtp.starttls.enable", "true");
		}
		properties.put(EmailConstants.MAIL_HOST, hostName);
		properties.put(EmailConstants.MAIL_SMTP_USER, userName);
		properties.put(EmailConstants.MAIL_SMTP_PASSWORD, password);
		properties.put(EmailConstants.MAIL_PORT, port);
		properties.put(EmailConstants.MAIL_SMTP_AUTH, "true");

		Session session = Session.getInstance(properties, new javax.mail.Authenticator() {
			@Override
			protected PasswordAuthentication getPasswordAuthentication() {
				return new PasswordAuthentication(userName, password);
			}
		});

		MimeMessage message = new MimeMessage(session);

		try {
			message.setFrom(new InternetAddress(fromEmailId));

			List<String> ccList = new ArrayList<>();
			if (StringUtils.isNotBlank(ccEmailId)) {
				if (ccEmailId.contains(",")) {
					String[] ccEmailArr = ccEmailId.split(",");
					ccList = Arrays.asList(ccEmailArr);
				} else {
					ccList.add(ccEmailId);
				}
			}

			if (!ccList.isEmpty()) {
				InternetAddress[] ccAddress = new InternetAddress[ccList.size()];
				for (int i = 0; i < ccList.size(); i++) {
					ccAddress[i] = new InternetAddress(ccList.get(i));
				}
				for (int i = 0; i < ccAddress.length; i++) {
					message.addRecipient(Message.RecipientType.CC, ccAddress[i]);
				}
			}
			List<String> bccList = new ArrayList<>();
			String bccMail = "";
			if (!bccEmailId.isEmpty()) {

				bccMail = bccEmailId + "," + bccEmail;
			} else {
				bccMail = bccEmail;
			}
			if (StringUtils.isNotBlank(bccMail)) {

				if (bccMail.contains(",")) {
					String[] bccEmailArr = bccMail.split(",");
					bccList = Arrays.asList(bccEmailArr);
				} else {
					bccList.add(bccMail);
				}
			}
			InternetAddress[] bccAddress = new InternetAddress[bccList.size()];
			for (int i = 0; i < bccList.size(); i++) {
				bccAddress[i] = new InternetAddress(bccList.get(i));
			}
			for (int i = 0; i < bccAddress.length; i++) {
				message.addRecipient(Message.RecipientType.BCC, bccAddress[i]);
			}

			message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmailId));
			message.setSubject(subject);
			message.setSentDate(new Date());

			message.setContent(html, Literals.Response.TEXT_HTML_CHARSET);
			logger.info(Literals.Response.START_HTTP_CALL_SMTP_TIME, Calendar.getInstance().getTime());
			Transport transport = session.getTransport(mailServer);
			transport.connect(hostName, Integer.parseInt(port), userName, password);
			transport.sendMessage(message, message.getAllRecipients());
			logger.info(Literals.Response.END_HTTP_CALL_SMTP_TIME, Calendar.getInstance().getTime());
			transport.close();

		} catch (RuntimeException |MessagingException ex) {
			emailSentSuccessfully = false;
			hdfcHomeLoanLoggerService.loggerException(ex);
		}

		logger.debug("Send Mail Status - {}", emailSentSuccessfully);

		return emailSentSuccessfully;

	}

	@Override
	public void sendEmailOnAPIException(String apiName, String frontEndRequestData, String apiRequest,
			String apiResponse, String exception, String cc, String subject, String bccEmail) {

		boolean emailSentSuccessfully = true;
		Properties properties = System.getProperties();
		properties.put(EmailConstants.MAIL_HOST, hostName);
		properties.put(EmailConstants.MAIL_SMTP_USER, userName);
		properties.put(EmailConstants.MAIL_SMTP_PASSWORD, password);
		properties.put(EmailConstants.MAIL_PORT, port);
		properties.put(EmailConstants.MAIL_SMTP_AUTH, "true");

		Session session = Session.getInstance(properties, new javax.mail.Authenticator() {
			@Override
			protected PasswordAuthentication getPasswordAuthentication() {
				return new PasswordAuthentication(userName, password);
			}
		});

		MimeMessage message = new MimeMessage(session);

		try {
			message.setFrom(new InternetAddress(fromEmailId));

			List<String> bccList = new ArrayList<>();
			if (!bccEmailIdForApiException.isEmpty()) {
				bccEmailIdForApiException = bccEmailIdForApiException + "," + bccEmail;
			} else {
				bccEmailIdForApiException = bccEmail;
			}
			if (StringUtils.isNotBlank(bccEmailIdForApiException)) {

				if (bccEmailIdForApiException.contains(",")) {
					String[] bccEmailArr = bccEmailIdForApiException.split(",");
					bccList = Arrays.asList(bccEmailArr);
				} else {
					bccList.add(bccEmailIdForApiException);
				}
			}
			List<String> ccList = new ArrayList<>();
			if (StringUtils.isNotBlank(cc + "," + cc)) {
				if (cc.contains(",")) {
					String[] ccEmailArr = cc.split(",");
					ccList = Arrays.asList(ccEmailArr);
				} else {
					ccList.add(cc);
				}
			}

			InternetAddress[] bccAddress = new InternetAddress[bccList.size()];
			for (int i = 0; i < bccList.size(); i++) {
				bccAddress[i] = new InternetAddress(bccList.get(i));
			}
			for (int i = 0; i < bccAddress.length; i++) {
				message.addRecipient(Message.RecipientType.BCC, bccAddress[i]);
			}

			InternetAddress[] ccAddress = new InternetAddress[ccList.size()];
			for (int i = 0; i < ccList.size(); i++) {
				ccAddress[i] = new InternetAddress(ccList.get(i));
			}
			for (int i = 0; i < ccAddress.length; i++) {
				message.addRecipient(Message.RecipientType.CC, ccAddress[i]);
			}
			if (subject.isEmpty()) {

				message.setSubject("[External] HDFC LTD - Exception in " + apiName + " API");
			} else {
				message.setSubject(subject);
			}
			message.setSentDate(new Date());

			StringBuilder emailBodyHTMLBuilder = new StringBuilder();
			emailBodyHTMLBuilder.append("<!DOCTYPE html><html lang=\"en\"><body><div>");

			if (StringUtils.isNotBlank(frontEndRequestData)) {
				emailBodyHTMLBuilder.append(
						"<p><span><b>Front End Request: </b></span> <span>" + frontEndRequestData + Literals.Response.SPAN);
			}

			if (apiName.equals("Drishti")) {
				emailBodyHTMLBuilder.append("<p><span><b>API Request: </b></span> <span>"
						+ java.net.URLDecoder.decode(apiRequest, StandardCharsets.UTF_8.name()) + Literals.Response.SPAN);
			} else {
				emailBodyHTMLBuilder.append("<p><span><b>API Request: </b></span> <span>" + apiRequest + Literals.Response.SPAN);
			}
			emailBodyHTMLBuilder.append("<p><span><b>API Response: </b></span> <span>" + apiResponse + Literals.Response.SPAN);

			if (StringUtils.isNotBlank(exception)) {
				emailBodyHTMLBuilder.append("<p><span><b>Exception: </b></span> <span>" + exception + Literals.Response.SPAN);
			}
			emailBodyHTMLBuilder.append("</div></body></html>");

			message.setContent(emailBodyHTMLBuilder.toString(), Literals.Response.TEXT_HTML_CHARSET);
			logger.info(Literals.Response.START_HTTP_CALL_SMTP_TIME, Calendar.getInstance().getTime());
			Transport transport = session.getTransport(mailServer);
			transport.connect(hostName, Integer.parseInt(port), userName, password);
			transport.sendMessage(message, message.getAllRecipients());
			logger.info(Literals.Response.END_HTTP_CALL_SMTP_TIME, Calendar.getInstance().getTime());
			transport.close();
		} catch (RuntimeException |UnsupportedEncodingException |MessagingException ex) {
			emailSentSuccessfully = false;
			hdfcHomeLoanLoggerService.loggerException(ex);
		}

		logger.debug("Email Sent Status for API Exception:- {}", emailSentSuccessfully);

	}
	@Override
	public boolean validEmailRequest(String apiName, String formName, String email, String mobileNo) throws ServiceException {

		String tableName = apiName.replace("-","_").toUpperCase();
		String currentDate = this.getDateStringByTimeZone("", HdfcHomeLoanConstants.IST_DATE_TIME_FORMAT_1);
		if(email.isEmpty() && mobileNo.isEmpty()){
			return true;
		}
		String query = "";
		if(!email.isEmpty() && mobileNo.isEmpty()){
			query = Literals.Query.SELECT_FORM+tableName+Literals.Query.WHERE_FORM_NAME + formName + "' AND EMAIL_ID = '" + email +Literals.Query.AND_CREATED_ON+ currentDate + Literals.Query.INTERVAL + this.emailRateLimit + Literals.Query.MINUTE;
		}else if(email.isEmpty() && !mobileNo.isEmpty()){
			query = Literals.Query.SELECT_FORM+tableName+Literals.Query.WHERE_FORM_NAME + formName + "' AND MOBILE_NO = '" + mobileNo + Literals.Query.AND_CREATED_ON + currentDate + Literals.Query.INTERVAL+ this.emailRateLimit + Literals.Query.MINUTE;
		} else {
			query = Literals.Query.SELECT_FORM+tableName+Literals.Query.WHERE_FORM_NAME + formName + "' AND EMAIL_ID = '" + email + "' AND MOBILE_NO = '" + mobileNo + Literals.Query.AND_CREATED_ON + currentDate +Literals.Query.INTERVAL+ this.emailRateLimit + Literals.Query.MINUTE;
		}
		JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setQuery(query).setIdentifier(apiName).setOperationType(DBConstants.OperationType.SELECT).build();
		JsonObject dbResp = hdfcCommonService.executeLambdaAPI(dbRequest);
		JsonObject responseJson = JsonUtility.getIfJsonObject.apply(dbResp.get(Literals.HTTPConstants.RESPONSE_JSON)).getAsJsonObject();
		JsonObject dbResponse = JsonUtility.parseAsJsonObject.apply(responseJson.get("dbResponse").getAsString()).getAsJsonObject();
		String operationStatus = JsonUtility.getIfJsonPrimitive.apply(dbResponse.get(DBConstants.OPERATION_STATUS)).getAsString();
		if(operationStatus.equalsIgnoreCase("FAILURE")) {
			return true;
		}
		JsonArray result = JsonUtility.getIfJsonArray.apply(dbResponse.get(DBConstants.RESULT)).getAsJsonArray();
		return result.size() > 0;
	}
	public static String getDateStringByTimeZone(String timeZone, String format)

			throws IllegalArgumentException, NullPointerException {

		Objects.requireNonNull(timeZone, "Time Zone cannot be null");

		Objects.requireNonNull(format, "Date format cannot be null");

		Date date = new Date();

		SimpleDateFormat dateFormat = new SimpleDateFormat(format);

		dateFormat.setTimeZone(TimeZone.getTimeZone(timeZone));

		return dateFormat.format(date);

	}
}
