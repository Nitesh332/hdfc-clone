package com.housingdevelopmentfinancecorp.core.servlets;

import com.housingdevelopmentfinancecorp.core.services.ValidateRequestService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;

@Component(service = Servlet.class, property = {
        Constants.SERVICE_DESCRIPTION + "= API Endpoint Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_GET,
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + "/hdfchome/ClearCash",
        "sling.servlet.extensions=" + "json" })
public class ClearCashServlet  extends SlingAllMethodsServlet {

    @Reference
    transient ValidateRequestService validateRequestService;
    @Override
    protected void doGet(SlingHttpServletRequest request,SlingHttpServletResponse response) throws ServletException, IOException {
        validateRequestService.getAPIRequest();
    }
}
