package com.hdfcbank.pws.core.models.impl;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import com.hdfcbank.pws.core.models.CustomCTAModel;

@Model(adaptables = Resource.class, adapters = {
    CustomCTAModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class CustomCTAImpl implements CustomCTAModel {

  @ValueMapValue
  public Boolean relAttr;

  @ValueMapValue
  public String fontSize;

  @ValueMapValue
  public String classname;

  @ValueMapValue
  public String backgroundColor;

  @ValueMapValue
  public String textColor;

  @ValueMapValue
  public String borderColor;

  @ValueMapValue
  public Boolean checkForCode;

  @ValueMapValue
  public String unicode;

  @ValueMapValue
  public String iconimg;

  @ValueMapValue
  public String hoverBackgroundColor;

  @ValueMapValue
  public String hoverTextColor;

  @ValueMapValue
  public String imgAlt;

  @ValueMapValue
  public String aosEffect;

  @ValueMapValue
  public String aosDuration;

  @ValueMapValue
  public String aosOffset;

  @ValueMapValue
  public String aosDelay;

  @ValueMapValue
  public String aosAnchor;

  @ValueMapValue
  public String aosAnchorPlacement;

  @Override
  public Boolean getRelAttr() {
    return relAttr;
  }

  @Override
  public Boolean getCheckForCode() {
    return checkForCode;
  }

  @Override
  public String getUnicode() {
    return unicode;
  }

  @Override
  public String getIconimg() {
    return iconimg;
  }

  @Override
  public String getHoverBackgroundColor() {
    return hoverBackgroundColor;
  }

  @Override
  public String getBackgroundColor() {
    return backgroundColor;
  }

  @Override
  public String getTextColor() {
    return textColor;
  }

  @Override
  public String getBorderColor() {
    return borderColor;
  }

  @Override
  public String getHoverTextColor() {
    return hoverTextColor;
  }

  @Override
  public String getImgAlt() {
    return imgAlt;
  }

  @Override
  public String getAosEffect() {
    return aosEffect;
  }

  @Override
  public String getAosDuration() {
    return aosDuration;
  }

  @Override
  public String getAosOffset() {
    return aosOffset;
  }

  @Override
  public String getAosDelay() {
    return aosDelay;
  }

  @Override
  public String getAosAnchor() {
    return aosAnchor;
  }

  @Override
  public String getAosAnchorPlacement() {
    return aosAnchorPlacement;
  }

  @Override
  public String getClassname() {
    return classname;
  }

}