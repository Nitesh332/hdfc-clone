package com.housingdevelopmentfinancecorp.core.models;

import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.Source;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.Objects;
@Model(adaptables = { Resource.class, SlingHttpServletRequest.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ImageModelOptimized {

    @Inject
    @Source("sling-object")
    ResourceResolver resourceResolver;
    
    @Inject
    @Default
    String imagePath;
    
    String imageLength;
    String imageWidth;


    @PostConstruct
    public void init(){
        if(Objects.nonNull(resourceResolver) && !imagePath.isEmpty()){
            Resource resource = resourceResolver.getResource(imagePath);
            if(Objects.nonNull(resource)) {
                Asset asset = resource.adaptTo(Asset.class);
                if (imagePath.contains(".svg")) {
                    imageLength = "25";
                    imageWidth = "25";
                }
                else {
                    imageLength = asset.getMetadata().containsKey(DamConstants.TIFF_IMAGELENGTH) ? asset.getMetadata().get(DamConstants.TIFF_IMAGEWIDTH).toString():"";
                    imageWidth = asset.getMetadata().containsKey(DamConstants.TIFF_IMAGELENGTH) ?asset.getMetadata().get(DamConstants.TIFF_IMAGEWIDTH).toString():"";
                }
                getImageLength();
                getImageWidth();
            }
        }
    }
    
    public String getImageLength() {
        return imageLength;
    }

    public String getImageWidth() {
        return imageWidth;
    }

}
