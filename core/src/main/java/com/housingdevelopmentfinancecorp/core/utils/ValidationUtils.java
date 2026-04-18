package com.housingdevelopmentfinancecorp.core.utils;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import org.apache.tika.Tika;

import java.util.Base64;
import java.util.Objects;

public class ValidationUtils {
	public static boolean isValidEmail(final String emailId) {
		String regex = "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$";
		if (Objects.nonNull(emailId)) {
			return emailId.matches(regex);
		}
		return false;
	}

	public static boolean isValidName(final String name) {
		String nameRegex = "^[a-zA-Z0-9_ ]+$";
		if (Objects.nonNull(name)) {
			return name.matches(nameRegex);
		}
		return false;
	}

	public static boolean isValidAlphanumeric(final String value) {
		String alphanumeric = "[a-zA-Z0-9\\s!@#$%?,._&=\\-+\\(\\)\\/]+";
		if (Objects.nonNull(value)) {
			return value.matches(alphanumeric);
		}
		return false;
	}
	public static boolean isValidAlphanumericNew(final String value) {
		String alphanumeric = "^[a-zA-Z0-9\\s!@#$%?,._&=\\-+()\\/'\"*:;|\\[\\]`\\\\]*$";
		if (Objects.nonNull(value)) {
			return value.matches(alphanumeric);
		}
		return false;
	}


	public static boolean isValidMobile(final String mobile) {
		String indianPattern = "^(\\+)?[0]?[456789]\\d{9,12}$";

		if (Objects.nonNull(mobile)) {
			return mobile.matches(indianPattern);
		}
		return false;
	}

	public static boolean isValidNRIMobile(final String mobile) {
		String indianNri = "^[0-9]{6,15}$";
		if (Objects.nonNull(mobile)) {
			return mobile.matches(indianNri);
		}
		return false;
	}

	public static boolean isValidPincode(final String pincode) {
		String pincodeRegex = "^[0-9]\\d{5}$";
		if (Objects.nonNull(pincode)) {
			return pincode.matches(pincodeRegex);
		}
		return false;
	}

	public static boolean isValidNumber(final String number) {
		String numberRegex = "[0-9+]+";
		if (Objects.nonNull(number)) {
			return number.matches(numberRegex);
		}
		return false;
	}

	public static boolean isNumberField(final String numberField) {
		String numberFieldRegex = "^[0-9]\\d{2,5}$";
		return numberField.matches(numberFieldRegex);
	}

	boolean validateKey(JsonObject reqBody, String keyName, String validationRegex) throws ServiceException {
		if(Objects.isNull(reqBody)){
			throw new ServiceException("Request can't be null");
		}else if(!reqBody.has(keyName)){
			throw new ValidationException(Literals.ValidationRegexConstats.KEY + keyName +" not fount.",-1);
		}else if(reqBody.get(keyName).isJsonNull()){
			throw new ValidationException(Literals.ValidationRegexConstats.KEY + keyName +" not null.",-1);
		}else if(reqBody.get(keyName).getAsString().isEmpty()){
			throw new ValidationException(Literals.ValidationRegexConstats.KEY + keyName +Literals.ValidationRegexConstats.NOT_EMPTY,-1);
		}else if (reqBody.get(keyName).isJsonArray() && reqBody.get(keyName).getAsJsonArray().size() == 0){
			throw new ValidationException(Literals.ValidationRegexConstats.KEY + keyName +Literals.ValidationRegexConstats.NOT_EMPTY,-1);
		}else if(reqBody.get(keyName).isJsonObject() && reqBody.get(keyName).getAsJsonObject().size() == 0){
			throw new ValidationException(Literals.ValidationRegexConstats.KEY + keyName +Literals.ValidationRegexConstats.NOT_EMPTY,-1);
		}
		if(!validationRegex.isEmpty() && !reqBody.get(keyName).isJsonArray() && !reqBody.get(keyName).isJsonObject() && reqBody.get(keyName).getAsString().matches(validationRegex)){
			return true;
		}else if(!reqBody.get(keyName).getAsString().matches(validationRegex)){
			throw new ValidationException("Invalid Key : "+ keyName,-1);
		}
		return true;
	}
    public static boolean isValidFileType(String base64) {
		byte[] fileBytes = Base64.getDecoder().decode(base64);
		String mimeType = new Tika().detect(fileBytes);
		return mimeType.equalsIgnoreCase("application/pdf");
	}

}
