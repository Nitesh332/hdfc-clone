package com.housingdevelopmentfinancecorp.core.models;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

public class DatabaseServiceModel {
	public static class Builder {
		private String identifier;
		private String operationType;
		private String conditionType;
		private JsonObject condition;
		private JsonObject data;
		private JsonArray columnNames;

		private String query;

		private Builder() {
		}

		public static Builder builder() {
			return new Builder();
		}

		public Builder setIdentifier(String identifier) {
			this.identifier = identifier;
			return this;
		}

		public String getConditionType() {
			return this.conditionType;
		}

		public Builder setConditionType(String conditionType) {
			this.conditionType = conditionType;
			return this;
		}

		public Builder setCondition(JsonObject condition) {
			this.condition = condition;
			return this;
		}

		public Builder setData(JsonObject data) {
			this.data = data;
			return this;
		}

		public Builder setOperationType(String operationType) {
			this.operationType = operationType;
			return this;
		}

		public JsonArray getColumnNames() {
			return columnNames;
		}

		public Builder setColumnNames(JsonArray columnNames) {
			this.columnNames = columnNames;
			return this;
		}

		public String getQuery() {
			return query;
		}

		public Builder setQuery(String query) {
			this.query = query;
			return this;
		}

		public JsonObject build() {
			JsonObject dbObj = new JsonObject();
			dbObj.addProperty("operationType", this.operationType);
			dbObj.addProperty("identifier", this.identifier);
			dbObj.add("data", this.data);
			dbObj.addProperty("conditionType", this.conditionType);
			dbObj.add("condition", this.condition);
			dbObj.add("columnNames", this.columnNames);
			dbObj.addProperty("query", this.query);
			return dbObj;
		}
	}
}
