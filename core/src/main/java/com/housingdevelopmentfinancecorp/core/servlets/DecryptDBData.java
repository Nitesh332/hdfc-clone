package com.housingdevelopmentfinancecorp.core.servlets;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.config.DBEncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.servlet.Servlet;
import java.io.IOException;

@Component(service = Servlet.class, immediate = true, property = {
        Constants.SERVICE_DESCRIPTION + "=Countries Data Servlet", "sling.servlet.methods=" + HttpConstants.METHOD_GET,
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + "/hdfchome/decrypt/db/data", "sling.servlet.extensions=" + "json"})
public class DecryptDBData extends SlingAllMethodsServlet {
    private transient  Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    transient DBEncryptDecryptConfigService dbEncryptDecryptConfigService;

    @Reference
    transient EncrypDecryptServiceProviderFactory encrypDecryptServiceProviderFactory;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        String refno = request.getParameter("refno");
        response.setContentType(Literals.HTTPConstants.APPLICATION_JSON);
        String formName = request.getParameter("formName");
        String query = "SELECT * FROM " + formName + " WHERE REF_ID ='" + refno + "';";
        log.debug("record query -->{}", query);
        try {
            JsonObject jsonObject =JsonUtility.parseAsJsonObject.apply(refno).getAsJsonObject();
            for (String keyStr : jsonObject.keySet()) {
                if (keyStr.equalsIgnoreCase("NAME") || keyStr.equalsIgnoreCase("MOBILE_NO") || keyStr.equalsIgnoreCase("EMAIL_ID") || keyStr.equalsIgnoreCase("REQUEST")|| keyStr.equalsIgnoreCase("TELEPHONE_NO")|| keyStr.equalsIgnoreCase("COORDINATOR_NAME")|| keyStr.equalsIgnoreCase("COORDINATOR_EMAIL_ID")|| keyStr.equalsIgnoreCase("COORDINATOR_LANDLINE_NO")|| keyStr.equalsIgnoreCase("COORDINATOR_MOBILE_NO")|| keyStr.equalsIgnoreCase("DOB")|| keyStr.equalsIgnoreCase("ALT_MOBILE_NO")|| keyStr.equalsIgnoreCase("RELATIVE_NAME")) {
                    String encruptedStr = JsonUtility.getIfJsonPrimitive.apply(jsonObject.get(keyStr)).getAsString();
                    String encDecryptProvider = dbEncryptDecryptConfigService.getEncDecryptProvider();
                    EncrypDecryptService encrypDecryptService = encrypDecryptServiceProviderFactory
                            .getEncryptDecryptServiceProvider(encDecryptProvider);
                    String plainText = encrypDecryptService.decryptData(encruptedStr);
                    jsonObject.addProperty(keyStr, plainText);
                }
            }
            response.getWriter().println(jsonObject);
        } catch (Exception e) {
            response.getWriter().println(e);
        }
    }
}
