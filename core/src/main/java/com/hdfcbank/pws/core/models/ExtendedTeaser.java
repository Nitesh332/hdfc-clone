package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface ExtendedTeaser {
  public List<Map<String, String>> getActions();

  public String getClassName();

  public String getActionContainerClassName();

  public String isCardVariantOption();

  public List<Map<String, String>> getEvenCardData();

  public List<Map<String, String>> getUnevenCardData();

  public List<Map<String, String>> getCardWithIconData();

  public List<Map<String, String>> getCardWithImageData();

  public String getHeadingType();

  public String getFileImage();

  public String getAltText();

  public String getImageTitle();

  public String getHeight();

  public String getWidth();

  public String getDisableLazyLoading();
  
  public String getEnableNofollow();
}