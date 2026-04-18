package com.housingdevelopmentfinancecorp.core.commons;

import com.google.gson.*;

import java.util.Objects;
import java.util.function.Function;

public class JsonUtility {
    private JsonUtility() {}
    public static final Function<JsonElement, JsonObject> getIfJsonObject = jsonElement -> Objects.isNull(jsonElement) ? new JsonObject() : (jsonElement.isJsonObject() ? jsonElement.getAsJsonObject() : new JsonObject());
    public static final Function<JsonElement, JsonPrimitive> getIfJsonPrimitive = jsonElement -> Objects.isNull(jsonElement) ? new JsonPrimitive("") : (jsonElement.isJsonPrimitive() ? jsonElement.getAsJsonPrimitive() : new JsonPrimitive(""));
    public static final Function<JsonElement, JsonArray> getIfJsonArray = jsonElement -> Objects.isNull(jsonElement) ? new JsonArray() : (jsonElement.isJsonArray() ? jsonElement.getAsJsonArray() : new JsonArray());
    public static final Function<String,JsonElement> parseJson = new JsonParser()::parse;

    public static final Function<String,JsonObject> parseAsJsonObject = jsonString -> getIfJsonObject.apply(parseJson.apply(jsonString));

    public static final Function<String,JsonArray> parseAsJsonArray = jsonString -> getIfJsonArray.apply(parseJson.apply(jsonString));



}
