package com.hdfcbank.pws.core.models.impl;

import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.models.ExtendedImage;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ChildResource;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import javax.annotation.PostConstruct;
import java.util.*;

@Model(adaptables = { Resource.class, SlingHttpServletRequest.class }, adapters = {
    ExtendedImage.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class ExtendedImageImpl implements ExtendedImage {

  @ChildResource(name = "sourceImageField")
  Resource sourceImageField;
 
  @ChildResource(name = "sourceImageFieldSecond")
  Resource sourceImageFieldSecond;

  @Self
  SlingHttpServletRequest request;
  
  @Self
  Resource componentResource;

  @ValueMapValue
  String linkTarget;

  @ValueMapValue
  String titleForImage;

  @ValueMapValue
  String enableNofollow;

  @ValueMapValue
  String imgLink;

  @ValueMapValue
  String customWidth;
  
  @ValueMapValue
  String customHeight;
  
  @ValueMapValue
  String isSecondImage;
  
  @ValueMapValue
  String imageRefSecond;
  
  @ValueMapValue
  String customWidthSecond;
  
  @ValueMapValue
  String customHeightSecond;
  
  @ValueMapValue
  String altSecond;
  
  @ValueMapValue
  String titleForSecondImage;

  @Override
  public List<Map<String, String>> getSourceMedia() {
    List<Map<String, String>> sourceMediaList = new ArrayList<>();
    if (sourceImageField != null) {
      for (Resource sourceObj : sourceImageField.getChildren()) {
        Map<String, String> sourceMap = new HashMap<>();
        sourceMap.put(Literals.SlingModelService.RESPONSIVE, Objects.isNull(sourceObj.getValueMap().get(Literals.SlingModelService.RESPONSIVE, String.class)) ? ""
            : sourceObj.getValueMap().get(Literals.SlingModelService.RESPONSIVE, String.class));
        sourceMap.put(Literals.SlingModelService.BREAK_POINT, Objects.isNull(sourceObj.getValueMap().get(Literals.SlingModelService.BREAK_POINT, String.class)) ? ""
            : sourceObj.getValueMap().get(Literals.SlingModelService.BREAK_POINT, String.class));
        sourceMap.put(Literals.SlingModelService.IMAGE_URL, Objects.isNull(sourceObj.getValueMap().get(Literals.SlingModelService.IMAGE_URL, String.class)) ? ""
            : sourceObj.getValueMap().get(Literals.SlingModelService.IMAGE_URL, String.class));
        sourceMediaList.add(sourceMap);
      }
      return sourceMediaList;
    }
    return sourceMediaList;
  }

  @Override
  public String getImgLink() {
    return imgLink;
  }

  @Override
  public String getEnableNofollow() {
    return enableNofollow;
  }

  @Override
  public String getLinkTarget() {
    return linkTarget;
  }
  
  @Override
  public String getTitleForImage() {
    return titleForImage;
  }

  @Override
  public String getCustomWidth() {
    return customWidth;
  }

  @Override
  public String getCustomHeight() {
    return customHeight;
  }

  @PostConstruct
  public void init() {
    this.componentResource = request.getResource();
  }

  @Override
  public List<Map<String, String>> getSourceMediaForSecond() {
    List<Map<String, String>> sourceMediaList = new ArrayList<>();
    if (sourceImageFieldSecond != null) {
      for (Resource sourceObj : sourceImageFieldSecond.getChildren()) {
        Map<String, String> sourceMap = new HashMap<>();
        sourceMap.put(Literals.SlingModelService.RESPONSIVE, Objects.isNull(sourceObj.getValueMap().get(Literals.SlingModelService.RESPONSIVE, String.class)) ? ""
            : sourceObj.getValueMap().get(Literals.SlingModelService.RESPONSIVE, String.class));
        sourceMap.put(Literals.SlingModelService.BREAK_POINT, Objects.isNull(sourceObj.getValueMap().get(Literals.SlingModelService.BREAK_POINT, String.class)) ? ""
            : sourceObj.getValueMap().get(Literals.SlingModelService.BREAK_POINT, String.class));
        sourceMap.put(Literals.SlingModelService.IMAGE_URL, Objects.isNull(sourceObj.getValueMap().get(Literals.SlingModelService.IMAGE_URL, String.class)) ? ""
            : sourceObj.getValueMap().get(Literals.SlingModelService.IMAGE_URL, String.class));
        sourceMediaList.add(sourceMap);
      }
      return sourceMediaList;
    }
    return sourceMediaList;
  }

  @Override
  public String getImgRefForSecond() {
    return imageRefSecond;
  }

  @Override
  public String getSecondImageCheckbox() {
    return isSecondImage;
  }

  @Override
  public String getCustomWidthForSecondImage() {
    return customWidthSecond;
  }

  @Override
  public String getCustomHeightForSecond() {
    return customHeightSecond;
  }

  @Override
  public String getAltTextForSecond() {
    return altSecond;
  }

  @Override
  public String getTitleForSecond() {
    return titleForSecondImage;
  }
}
