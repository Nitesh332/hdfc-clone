package com.hdfcbank.pws.core.models.impl;

import com.google.gson.JsonArray;
import com.hdfcbank.pws.core.models.BlogsListingModel;

import com.hdfcbank.pws.core.services.BlogListingService;
import org.apache.sling.api.SlingHttpServletRequest;

import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import java.util.*;

@Model(adaptables = {SlingHttpServletRequest.class}, adapters = {BlogsListingModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class BlogsListingModelImpl implements BlogsListingModel {

    Logger logger = LoggerFactory.getLogger(this.getClass());
    @ValueMapValue
    String[] category;
    @Self
    SlingHttpServletRequest request;
    @ValueMapValue
    String[] subCategory;
    @ValueMapValue
    String[] type;
    @ValueMapValue
    String[] tags;
    @ValueMapValue
    String limitPerPage;
    @OSGiService
    BlogListingService blogListingService;
    @Override
    public List<Map<String, Object>> getBlogsListingData() {
        return blogListingService.getCategory(Arrays.asList(category),Arrays.asList(subCategory),Arrays.asList(tags),Arrays.asList(type),limitPerPage);
    }

    @PostConstruct
    public void init(){
        this.category = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("category",new String[0]);
        this.type = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("type",new String[0]);
        this.subCategory  = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("subCategory",new String[0]);
        this.tags = request.getResourceResolver().getResource(request.getResource().getPath()).getValueMap().get("tags",new String[0]);
    }

    public Map<String,Object> getCategory() {
        Map<String,Object> map=new LinkedHashMap<>();
        map.put("category",category);
        map.put("subCategory",subCategory);
        map.put("type",type);
        map.put("tags",tags);
        return map;
    }
}