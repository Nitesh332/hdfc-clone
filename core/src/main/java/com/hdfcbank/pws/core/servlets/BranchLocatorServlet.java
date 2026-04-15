package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonArray;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.BranchLocatorCFService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.servlet.Servlet;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Objects;

@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=apps/hdfc/branch-locator" ,
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json"})
public class BranchLocatorServlet extends SlingAllMethodsServlet {
    @Reference
    transient BranchLocatorCFService branchLocatorCFService;

    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
        response.setCharacterEncoding("UTF-8");

        String[] selectors = request.getRequestPathInfo().getSelectors();

        if (selectors.length >= 2) {
            String type = selectors[0];
            String value = selectors[1];

            if ("pincode".equalsIgnoreCase(type)) {
                if(Objects.nonNull(value) && value.length() == 6){
                    response.getWriter().println(branchLocatorCFService.getBranchesByPincode(type, value));
                }else {
                    response.getWriter().println(new JsonArray());
                }
            } else if ("city".equalsIgnoreCase(type)) {
                response.getWriter().println(branchLocatorCFService.getBranchesByCity(type, value));
            } else {
                response.getWriter().println(branchLocatorCFService.branchLocatorCFResponse(type, value));
            }
        }else {
            response.getWriter().println(new JsonArray());
        }
    }
}
