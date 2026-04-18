package com.hdfcbank.pws.core.servlets;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.CardsService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.servlet.Servlet;
import java.io.IOException;


import static com.hdfcbank.pws.core.servlets.CardsServlet.CARDS_SERVLET_RESOURCE_TYPE;


@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=" + CARDS_SERVLET_RESOURCE_TYPE,
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json"
})
public class CardsServlet extends SlingAllMethodsServlet {
    static final String CARDS_SERVLET_RESOURCE_TYPE = "apps/hdfc/cards";
    @Reference
    transient CardsService cardsService;
    @Override
    protected void doGet( SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
        String rootPath = request.getParameter("rootPath");
        response.getWriter().println(cardsService.getCardsCFData(rootPath));
    }
}
