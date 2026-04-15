package com.hdfcbank.pws.core.servlets;

import static com.hdfcbank.pws.core.servlets.CardsServlet.CARDS_SERVLET_RESOURCE_TYPE;
import java.io.IOException;
import java.util.Objects;
import javax.servlet.Servlet;

import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.CardsService;
@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=" + CARDS_SERVLET_RESOURCE_TYPE,
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json"})
public class CardsServlet extends SlingAllMethodsServlet {
	public static final String CARDS_SERVLET_RESOURCE_TYPE = Literals.CARDS_SERVLET_SERVLET;
	@Reference
	transient CardsService cardsService;
    @Reference
    transient HDFCBankURLConfig hdfcBankURLConfig;

    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
        String value = request.getRequestPathInfo().getSuffix();
        if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.nonNull(value)) {
            response.getWriter().println(cardsService.getCardsCFListingData(hdfcBankURLConfig.hdfcDamBaseUrl()+value));
        }
    }
}
