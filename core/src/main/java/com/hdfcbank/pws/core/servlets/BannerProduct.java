package com.hdfcbank.pws.core.servlets;

import static com.hdfcbank.pws.core.servlets.BannerProduct.BANNER_PRODUCT_RESOURCE_TYPE;

import java.io.IOException;
import java.util.Objects;

import javax.servlet.Servlet;

import com.day.cq.dam.api.DamConstants;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.BannerBoxProductService;

@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        ServletResolverConstants.SLING_SERVLET_RESOURCE_TYPES + "=" + BANNER_PRODUCT_RESOURCE_TYPE,
        ServletResolverConstants.SLING_SERVLET_EXTENSIONS + "=json"})
public class BannerProduct extends SlingAllMethodsServlet {

    static final String BANNER_PRODUCT_RESOURCE_TYPE = Literals.BANNER_PRODUCT_SERVLET;

    @Reference
    transient BannerBoxProductService bannerBoxProductService;

    @Reference
    transient HDFCBankURLConfig hdfcBankURLConfig;
    @Reference
    transient ResourceHelper resourceHelper;

    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        response.setContentType(HdfcPwsConstants.APPLICATION_JSON);
        String rootPath = request.getRequestPathInfo().getSuffix();
        ResourceResolver resourceResolver = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            if (Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl()) && Objects.nonNull(rootPath)) {
                String url = hdfcBankURLConfig.hdfcDamBaseUrl() + rootPath;
                Resource resource = resourceResolver.getResource(url);
                if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    response.getWriter().println(bannerBoxProductService.getBannerBoxCfProductListingData(url));
                } else {
                    response.getWriter().println(bannerBoxProductService.getCFData(url));
                }
            }
        } catch (RuntimeException e) {
            response.getWriter().println("Exception :"+e.getMessage()+e);
        }finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
    }
}
