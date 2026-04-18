package com.hdfcbank.pws.core.models.impl;

import com.adobe.cq.wcm.core.components.models.Breadcrumb;

import com.adobe.cq.wcm.core.components.models.NavigationItem;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.models.BreadcrumbModel;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.factory.ModelFactory;

import javax.annotation.PostConstruct;
import java.util.Collection;
import java.util.Iterator;

@Model(adaptables = {SlingHttpServletRequest.class}, adapters = {
        BreadcrumbModel.class}, resourceType = BreadcrumbImpl.RESOURCE_TYPE, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BreadcrumbImpl implements BreadcrumbModel {
    protected static final String RESOURCE_TYPE = "hdfcbankpws/components/hdfc/breadcrumb/breadcrumb";
    @Self
    Resource compResource;
    private Breadcrumb breadcrumb;
    @OSGiService
    private ModelFactory modelFactory;
    @Self
    SlingHttpServletRequest request;

    @Override
    public String getData() {
        return breadcrumb.getData().getJson();
    }

    @Override
    public Collection<NavigationItem> getItems() {
        return breadcrumb.getItems();
    }

    @Override
    public String getID() {
        return breadcrumb.getId();
    }

    @Override
    public String getSchema() {
        StringBuilder schemaString = new StringBuilder();
        if (compResource.getValueMap().get("enableSchema", String.class).equalsIgnoreCase("true")) {
            JsonObject jsonObject = new JsonObject();
            jsonObject.addProperty("@context", "https://schema.org/");
            jsonObject.addProperty("@type", "BreadcrumbList");

            Collection<NavigationItem> breadcrumbItems = breadcrumb.getItems();
            Iterator<NavigationItem> breadcrumbValue = breadcrumbItems.iterator();
            int i = 1;
            JsonArray jsonArray = new JsonArray();

            while (breadcrumbValue.hasNext()) {
                JsonObject responseObject = new JsonObject();
                NavigationItem navigationItem = breadcrumbValue.next();
                responseObject.addProperty("@type", "ListItem");
                responseObject.addProperty("position", i);
                responseObject.addProperty("name", navigationItem.getTitle());
                responseObject.addProperty("item", navigationItem.getLink().getHtmlAttributes().get("href").toString());
                jsonArray.add(responseObject);
                i++;
            }
            jsonObject.add("itemListElement", jsonArray);
            Gson gson = new GsonBuilder().disableHtmlEscaping().setPrettyPrinting().create();
            String formattedJsonString = gson.toJson(jsonObject);
            schemaString.append("<script type=\"application/ld+json\">");
            schemaString.append(formattedJsonString);
            schemaString.append("</script>");


        }
        return schemaString.toString();
    }

    @PostConstruct
    public void init() {
        this.compResource = request.getResource();
        breadcrumb = modelFactory.getModelFromWrappedRequest(request, request.getResource(), Breadcrumb.class);
    }

}
