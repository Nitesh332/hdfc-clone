package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface ExtendedImage {
  List<Map<String, String>> getSourceMedia();
  
  String getImgLink();
  
  String getEnableNofollow();
  
  String getLinkTarget();

  String getTitleForImage();
  
  String getCustomWidth();
  
  String getCustomHeight();
  
  String getSecondImageCheckbox();
   
  List<Map<String, String>> getSourceMediaForSecond();
  
  String getImgRefForSecond(); 
  
  String getCustomWidthForSecondImage();
  
  String getCustomHeightForSecond();

  String getAltTextForSecond();

  String getTitleForSecond();
}
