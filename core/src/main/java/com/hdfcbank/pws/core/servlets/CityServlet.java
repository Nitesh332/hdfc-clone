package com.hdfcbank.pws.core.servlets;


import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.BranchLocatorService;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import javax.servlet.Servlet;
import javax.servlet.ServletException;

import java.io.IOException;
import java.util.Objects;

import static com.hdfcbank.pws.core.servlets.CityServlet.CITY_SERVLET_RESOURCE_TYPE;


@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=" + CITY_SERVLET_RESOURCE_TYPE,
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json"})
public class CityServlet extends SlingAllMethodsServlet {
    public static final String CITY_SERVLET_RESOURCE_TYPE = Literals.CITY_SERVLET_SERVLET;
    @Reference
    protected transient BranchLocatorService branchLocatorService;
    @Reference
    transient HDFCBankURLConfig hdfcBankURLConfig;
    @Override
    protected void doGet( SlingHttpServletRequest request,  SlingHttpServletResponse response) throws ServletException, IOException {
        try {
            response.setContentType("application/json");
            String path = request.getRequestPathInfo().getSuffix();
            if(Objects.nonNull(path)&&Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())) {
                response.getWriter().println(branchLocatorService.cityList(hdfcBankURLConfig.hdfcDamBaseUrl() + path));
            }
        } catch (RuntimeException e) {
            response.getWriter().println(e.getMessage());
        }
    }
}
