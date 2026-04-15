package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;

public interface HdfcEmailService {

    boolean sendEmail(JsonObject templateDetailsJson);


}
