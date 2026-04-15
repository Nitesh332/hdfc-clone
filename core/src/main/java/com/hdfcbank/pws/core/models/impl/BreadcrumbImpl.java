package com.hdfcbank.pws.core.models.impl;

import java.util.*;

import javax.annotation.PostConstruct;
import javax.inject.Inject;


import com.hdfcbank.pws.core.config.CanonicalUrlConfig;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;

import org.apache.sling.models.factory.ModelFactory;

import com.adobe.cq.wcm.core.components.models.Breadcrumb;
import com.adobe.cq.wcm.core.components.models.NavigationItem;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.models.BreadcrumbModel;

import static com.hdfcbank.pws.core.constants.Literals.HTTP;
import static com.hdfcbank.pws.core.utils.GlobalUtil.formatURL;


@Model(adaptables = {SlingHttpServletRequest.class}, adapters = {
        BreadcrumbModel.class}, resourceType = BreadcrumbImpl.RESOURCE_TYPE, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BreadcrumbImpl implements BreadcrumbModel {
    protected static final String RESOURCE_TYPE = "hdfcbankpws/components/hdfc/breadcrumb/breadcrumb";

    @OSGiService
    CanonicalUrlConfig canonicalUrlConfig;

    @Self
    Resource compResource;
    private Breadcrumb breadcrumb;
    @OSGiService
    private ModelFactory modelFactory;
    @Self
    SlingHttpServletRequest request;
    @OSGiService
    HDFCBankURLConfig hdfcBankURLConfig;
    @SuppressWarnings("java:S6813")
    @Inject
    boolean enableSchema;

    @Override
    public String getData() {
        return Objects.requireNonNull(breadcrumb.getData()).getJson();
    }

    @Override
    public Collection<NavigationItem> getItems() {
        return breadcrumb.getItems();
    }

    @Override
    public String getID() {
        return breadcrumb.getId();
    }
    @SuppressWarnings("java:S135")
    @Override
    public String getSchema() {
        JsonObject jsonObject = new JsonObject();
        if (!enableSchema) {
        String domainName = canonicalUrlConfig.getDomain();
        if (domainName == null || !domainName.startsWith(HTTP)) {
            domainName = request.getScheme() + "://" + request.getServerName();
        }

        jsonObject.addProperty("@context", "https://schema.org/");
        jsonObject.addProperty("@type", "BreadcrumbList");

        JsonArray jsonArray = new JsonArray();

        List<NavigationItem> items = new ArrayList<>(breadcrumb.getItems());

        int position = 1;
        String language = request.getLocale().getLanguage(); // en, hi, etc.
        for (NavigationItem navigationItem : items) {

            if (navigationItem.getLink() == null ||
                    navigationItem.getLink().getHtmlAttributes() == null ||
                    navigationItem.getLink().getHtmlAttributes().get("href") == null) {
                continue;
            }

            String path = navigationItem.getLink()
                    .getHtmlAttributes()
                    .get("href")
                    .toString();

            // Remove .html
            path = path.replace(".html", "");

            //REMOVE LANGUAGE ROOT (robust check)
            if (path.endsWith("/" + language)) {
                continue;
            }

            JsonObject listItem = new JsonObject();
            listItem.addProperty("@type", "ListItem");
            listItem.addProperty("position", position);
            listItem.addProperty("name", navigationItem.getTitle());

            String fullUrl = formatURL(
                    hdfcBankURLConfig.getInnerPagePath(),
                    path,
                    domainName
            );

            listItem.addProperty("item", fullUrl.replace("/en",""));

            jsonArray.add(listItem);
            position++;
        }

        jsonObject.add("itemListElement", jsonArray);
    }

        return "<script type=\"application/ld+json\">"
                + jsonObject.toString()
                + "</script>";
    }

    @PostConstruct
    public void init() {
        this.compResource = request.getResource();
        breadcrumb = modelFactory.getModelFromWrappedRequest(request, request.getResource(), Breadcrumb.class);
    }

}
