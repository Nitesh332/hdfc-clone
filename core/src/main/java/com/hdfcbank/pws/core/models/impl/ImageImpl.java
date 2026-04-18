package com.hdfcbank.pws.core.models.impl;


import com.hdfcbank.pws.core.models.Image;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import javax.annotation.PostConstruct;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {Image.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class ImageImpl implements Image {

    @Self
    Resource componentResource;
    @Self
    SlingHttpServletRequest request;
    @ValueMapValue
    String darkFileReference;
    @ValueMapValue
    String altForDark;

    @ValueMapValue
    String disableLazyLoadingForDark;

    @ValueMapValue
    String width;
    @ValueMapValue
    String height;


    @ValueMapValue
    String link;
    @ValueMapValue
    String linkTarget;
    @ValueMapValue
    String enableNoFollow;

    @Override
    public String getLinkTarget() {
        return linkTarget;
    }

    @Override
    public String getLinkURL() {
        return link;
    }


    @Override
    public String getDarkFileReference() {
        return darkFileReference;
    }

    @Override
    public String getAltForDark() {
        return altForDark;
    }

    @Override
    public String getDisableLazyLoadingForDark() {
        return disableLazyLoadingForDark;
    }





    @Override
    public String getWidth() {
        return width;
    }

    @Override
        public String getHeight() {
        return height;
    }

    @Override
    public String getRel() {
        return enableNoFollow;
    }
    @PostConstruct
    public void init()
    {
        this.componentResource=request.getResource();
    }
}
