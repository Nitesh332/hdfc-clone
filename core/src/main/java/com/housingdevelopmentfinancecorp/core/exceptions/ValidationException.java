package com.housingdevelopmentfinancecorp.core.exceptions;

public class ValidationException extends ServiceException {

    public ValidationException(String message) {
        super(message);
        this.setStatusType("validation");
    }
    public ValidationException(String message, int statusCode) {
        super(message, statusCode);
        this.setStatusType("validation");
    }
}
