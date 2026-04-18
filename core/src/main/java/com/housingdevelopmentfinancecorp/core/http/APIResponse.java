package com.housingdevelopmentfinancecorp.core.http;

import java.util.Objects;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.Literals;

public class APIResponse {

	private APIResponse() {
	}

	public static class Builder {
		private String status;
		private int statusCode;
		private String errorMessage;
		private JsonObject response;

		public static Builder builder() {
			return new Builder();
		}

		private Builder() {
			this.setStatus("SUCCESS").setStatusCode(-1).setResponse(new JsonObject())
					.setErrorMessage(Literals.EMPTY_STRING);
		}

		public Builder setStatus(String status) {
			Objects.requireNonNull(status);
			this.status = status;
			return this;
		}

		public Builder setStatusSuccess() {
			this.status = "SUCCESS";
			return this;
		}

		public Builder setStatusFailure() {
			this.status = "FAILURE";
			return this;
		}

		public Builder setStatusCode(int statusCode) {
			Objects.requireNonNull(statusCode);
			this.statusCode = statusCode;
			return this;
		}

		public Builder setErrorMessage(String errorMessage) {
			Objects.requireNonNull(errorMessage);
			this.errorMessage = errorMessage;
			return this;
		}

		public Builder setResponse(JsonObject response) {
			Objects.requireNonNull(response);
			this.response = response;
			return this;
		}

		public JsonObject build() {
			JsonObject respObj = new JsonObject();
			respObj.addProperty("status", this.status);
			respObj.addProperty("errorMessage", this.errorMessage);
			respObj.addProperty("statusCode", this.statusCode);
			respObj.add("responseJson", this.response);
			return respObj;
		}
	}
}
