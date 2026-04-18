package com.hdfcbank.pws.core.servlets;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.BannerBoxProductService;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import javax.servlet.Servlet;
import java.io.IOException;
import java.util.Objects;

import static com.hdfcbank.pws.core.servlets.BannerProduct.BANNER_PRODUCT_RESOURCE_TYPE;


@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "="+BANNER_PRODUCT_RESOURCE_TYPE,
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json"
})
public class BannerProduct extends SlingAllMethodsServlet {

    final static String BANNER_PRODUCT_RESOURCE_TYPE="apps/hdfc/bannerProduct";

    @Reference
    transient BannerBoxProductService bannerBoxProductService;
    @Override
    protected void doGet( SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
        String rootPath = request.getParameter("rootPath");
        String productPath=request.getParameter("productPath");
        if(Objects.nonNull(rootPath)&&!rootPath.isEmpty()) {
            response.getWriter().println(bannerBoxProductService.getBannerBoxCfProductListingData(rootPath));
        }else if(Objects.nonNull(productPath)&&!productPath.isEmpty()){
            response.getWriter().println(bannerBoxProductService.getCFData(productPath));
        }
    }
}
