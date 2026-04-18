package com.housingdevelopmentfinancecorp.core.commons;

import com.google.gson.JsonObject;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Objects;

public class HdfcUtility {

    public static String writeException(Exception e) {
        Objects.requireNonNull(e);
        StringWriter stringWriter = new StringWriter();
        PrintWriter printWriter = new PrintWriter(stringWriter);
        e.printStackTrace(printWriter);
        return stringWriter.toString();
    }
    public static JsonObject responseObject(boolean status,String sequenceNo){
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("status","SUCCESS");
        jsonObject.addProperty("errorMessage","");
        jsonObject.addProperty("statusCode",200);
        JsonObject responseObj = new JsonObject();
        responseObj.addProperty("emailAttachment",status);
        responseObj.addProperty("refNo",sequenceNo);
        jsonObject.add("responseJson",responseObj);
        return jsonObject;
    }
}
