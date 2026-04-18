package com.hdfcbank.pws.core.models.impl;

import com.day.cq.dam.api.DamConstants;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.PWSWebConfig;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.models.BlogsModel;
import com.hdfcbank.pws.core.services.BetterMoneyChoiceService;
import com.hdfcbank.pws.core.services.BlogsService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import javax.annotation.PostConstruct;
import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.swing.text.Style;
import java.util.*;


@Model(adaptables = {SlingHttpServletRequest.class}, adapters = {BlogsModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class BlogsModelImpl implements BlogsModel {
    @ScriptVariable
    ValueMap pageProperties;

    @ScriptVariable
    ValueMap properties;

    @Self
    SlingHttpServletRequest request;
    @Self
    Resource resource;
    @ScriptVariable
    Style currentStyle;
    @ValueMapValue
    String[] category;
    @ValueMapValue
    String[] subCategory;
    @ValueMapValue
    String[] type;
    @ValueMapValue
    String[] tags;

    @ValueMapValue
    String rootPath;

    @ValueMapValue
    String cqTagPath;

    @ValueMapValue
    String cfModel;
    @OSGiService
    BlogsService blogsService;
    @OSGiService
    ResourceHelper resourceHelper;

    @OSGiService
    BetterMoneyChoiceService betterMoneyChoiceService;

    @OSGiService
    PWSWebConfig pwsWebConfig;

    @Override
    public List<Map<String, Object>> getBlogsResponse() {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        if ((Objects.nonNull(pageProperties.get("reference")) && Objects.isNull(category)) || ((Objects.nonNull(pageProperties.get("reference")) && category.length == 0))) {
            Resource resource = resourceResolver.getResource(pageProperties.get("reference").toString());
            if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                return blogsService.getBlogsCFData(pageProperties.get("reference").toString());
            }
        } else {

            return blogsService.getBlogsFolderData(pwsWebConfig.getBlogCFURL(), Arrays.asList(category), Arrays.asList(subCategory), Arrays.asList(type), Arrays.asList(tags));
        }

        return new LinkedList<>();
    }

    @Override
    public Map<String, Object> getBlogsCfData() {
        return betterMoneyChoiceService.getContentFragment(rootPath);
    }

    @Override
    public List<Map<String, Object>> getReletedData() throws RepositoryException {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Resource resource = resourceResolver.getResource(request.getResource().getPath());
        Node node = resource.adaptTo(Node.class);
        NodeIterator nodeIterator = node.getNode("customPathField").getNodes();
        List<String> list = new LinkedList<>();
        while (nodeIterator.hasNext()) {
            Node nodeResponse = nodeIterator.nextNode();
            String path = nodeResponse.getProperty("rootPath").getString();
            list.add(path);
        }

        return blogsService.getReletedCFData(list);
    }

    @Override
    public Map<String, Object> getCategoryData() {
        return blogsService.getCategory(cqTagPath);
    }

    @PostConstruct
    public void init() {
        if (Objects.nonNull(request)) {
            this.resource = request.getResource();

        }
        this.category = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("category", new String[0]);
        this.type = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("type", new String[0]);
        this.subCategory = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("subCategory", new String[0]);
        this.tags = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("tags", new String[0]);
    }

    public Map<String, Object> getCategory() {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("category", category);
        map.put("subCategory", subCategory);
        map.put("type", type);
        map.put("tags", tags);
        return map;
    }

    @Override
    public String getSchema() {
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        StringBuilder schemaString = new StringBuilder();
        if(resource.getValueMap().get("enableBlogDetailSchema",String.class).equalsIgnoreCase("true")) {
            JsonObject responseObject = new JsonObject();
            if ((Objects.nonNull(pageProperties.get("reference")) && Objects.isNull(category)) || ((Objects.nonNull(pageProperties.get("reference")) && category.length == 0))) {
                Resource resource = resourceResolver.getResource(pageProperties.get("reference").toString());
                if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    blogsService.getBlogsCFData(pageProperties.get("reference").toString());
                    List<Map<String, Object>> mapList = blogsService.getBlogsCFData(pageProperties.get("reference").toString());
                    responseObject.addProperty("@context", "https://schema.org");
                    responseObject.addProperty("@type", "BlogPosting");
                    for (Object item : mapList) {
                        if (item instanceof Map<?, ?>) {
                            Map<?, ?> itemMap = (Map<?, ?>) item;
                            responseObject.addProperty("headline", itemMap.get("title").toString());
                            responseObject.addProperty("image", itemMap.get("bannerImage").toString());
                            JsonObject authorObject = new JsonObject();
                            authorObject.addProperty("@type", "Person");
                            authorObject.addProperty("name", itemMap.get("authorName").toString());
                            responseObject.add("author", authorObject);
                            JsonObject publisherObject = new JsonObject();
                            publisherObject.addProperty("@type", "Organization");
                            publisherObject.addProperty("name", Literals.BRAND_NAME);
                            responseObject.add("publisher", publisherObject);
                            responseObject.addProperty("datePublished", itemMap.get("dateAndTime").toString());
                            responseObject.addProperty("dateModified", "");
                            itemMap.get("dateAndTime");
                        }
                    }
                }
            }
            Gson gson = new GsonBuilder().disableHtmlEscaping().setPrettyPrinting().create();
            String formattedJsonString = gson.toJson(responseObject);
            schemaString.append("<script type=\"application/ld+json\">");
            schemaString.append(formattedJsonString);
            schemaString.append("</script>");
        }
        return schemaString.toString();
    }
}
