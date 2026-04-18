package com.housingdevelopmentfinancecorp.core.exceptions;

public class ServiceException extends Exception {

    private String message;
    private int statusCode = -1;
    private String statusType = "service";

    public ServiceException(String message) {
        super(message);
        this.message = message;
    }
    public ServiceException(String message, int statusCode) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
    }

    public ServiceException(String message, int statusCode, String statusType) {
        super(message);
        this.message = message;
        this.statusCode = statusCode;
        this.statusType = statusType;
    }

    @Override
    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public int getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(int statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusType() {
        return statusType;
    }

    public void setStatusType(String statusType) {
        this.statusType = statusType;
    }
}
