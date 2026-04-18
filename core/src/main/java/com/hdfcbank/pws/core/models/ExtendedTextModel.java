package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface ExtendedTextModel {
  String getTextcolor();

  String getBgcolor();

  String getAosEffect();

  String getAosDuration();
  
  String getAosOffset();

  String getAosDelay();
  
  String getAosAnchor();
  
  String getAosAnchorPlacement();
  
  String getDisplayProp();
  
  String getAosDelayStep();
  
  String getAosDurationStep();

  List<Map<String, String>> getChildAosElementName();

}
