package com.hdfcbank.pws.core.models;

public interface Image {
  String getLinkTarget();

  String getLinkURL();

  String getDarkFileReference();

  String getAltForDark();

  String getDisableLazyLoadingForDark();

  String getWidth();

  String getHeight();

  String getRel();

}
