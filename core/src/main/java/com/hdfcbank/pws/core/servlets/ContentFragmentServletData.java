package com.hdfcbank.pws.core.servlets;


import com.hdfcbank.pws.core.services.CardsService;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import javax.servlet.Servlet;
import java.io.IOException;

import static com.hdfcbank.pws.core.servlets.ContentFragmentServletData.CONTENT_FRAGMENT_RESOURCE_TYPE;

@Component(service = Servlet.class, property ={
        Constants.SERVICE_DESCRIPTION + "=Excel to Node Converter Servlet",
        "sling.servlet.methods=" + HttpConstants.METHOD_GET,
        "sling.servlet.resourceTypes="+CONTENT_FRAGMENT_RESOURCE_TYPE})
public class ContentFragmentServletData  extends SlingAllMethodsServlet {
    final static String CONTENT_FRAGMENT_RESOURCE_TYPE="apps/content/fragment";
    @Reference
    protected transient CardsService cardsService;

    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws  IOException {
            try {
                response.setContentType("application/json");
                String path = request.getParameter("rootPath");
                response.getWriter().println(cardsService.getCardsCFData(path));
            } catch (RuntimeException e) {
                response.getWriter().println(e.getMessage());
            }
        }
}
