package com.hdfcbank.pws.core.models.impl;


import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.models.ExtendedTeaser;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ChildResource;

import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import javax.annotation.PostConstruct;
import java.util.*;

import static com.hdfcbank.pws.core.utils.QueryUtility.checkStringValueIsNull;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
    ExtendedTeaser.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ExtendedTeaserImpl implements ExtendedTeaser {
  @ChildResource(name = "actions")
  Resource actionFieldResource;
  @Self
  Resource compResource;
  @Self
  SlingHttpServletRequest request;

  @ValueMapValue
  String actionContainerClassName;

  @ValueMapValue
  String fileImage;
  @ValueMapValue
  String heightForImage;
  @ValueMapValue
  String widthForImage;

  @ValueMapValue
  String altText;

  @ValueMapValue
  String imageTitle;

  @ValueMapValue
  String disableLazyLoading;
  @ValueMapValue
  String type;
  @ValueMapValue
  String className;

  @ValueMapValue
  String cardVariantOption;
  
  @ValueMapValue
  String enableNofollow;

  @Override
  public List<Map<String, String>> getActions() {
    List<Map<String, String>> actionsList = new ArrayList<>();
    if (actionFieldResource != null) {
      for (Resource actionObj : actionFieldResource.getChildren()) {
        Map<String, String> actionMap = new HashMap<>();
        actionMap.put(Literals.ExtendedTeaser.TEXT, checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.TEXT, String.class)));
        actionMap.put(Literals.ExtendedTeaser.LINK,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.LINK, String.class)));
        actionMap.put(Literals.ExtendedTeaser.LINK_TARGET,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.LINK_TARGET, String.class)));
        actionMap.put(Literals.ExtendedTeaser.BORDER_COLOR,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.BORDER_COLOR, String.class)));
        actionMap.put(Literals.ExtendedTeaser.ICON_CLASS_NAME,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.ICON_CLASS_NAME, String.class)));
        actionMap.put(Literals.ExtendedTeaser.TEXT_COLOR, checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.TEXT_COLOR, String.class)));
        actionMap.put(Literals.ExtendedTeaser.BG_COLOR, checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.BG_COLOR, String.class)));
        actionMap.put(Literals.ExtendedTeaser.CHECK_FOR_CODE, checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.CHECK_FOR_CODE, String.class)));
        actionMap.put(Literals.ExtendedTeaser.UNICODE, checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.UNICODE, String.class)));
        actionMap.put(Literals.ExtendedTeaser.ENABLE_NO_FOLLOW,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.ENABLE_NO_FOLLOW, String.class)));
        actionMap.put(Literals.ExtendedTeaser.CTA_CLASS_NAME, checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.CTA_CLASS_NAME, String.class)));
        actionMap.put(Literals.ExtendedTeaser.HOVER_BG_COLOR,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.HOVER_BG_COLOR, String.class)));
        actionMap.put(Literals.ExtendedTeaser.HOVER_TEXT_COLOR,checkStringValueIsNull(actionObj.getValueMap().get(Literals.ExtendedTeaser.HOVER_TEXT_COLOR, String.class)));
        actionsList.add(actionMap);
      }
      return actionsList;
    }
    return actionsList;
  }

  @Override
  public List<Map<String, String>> getEvenCardData() {
    List<Map<String, String>> cardMap = new ArrayList<>();
    Resource resource = compResource.getChild("evenCardField");
    if (resource != null) {
      for (Resource resourceDetails : resource.getChildren()) {
        Map<String, String> caMap = new HashMap<>();
        caMap.put(Literals.ExtendedTeaser.CARD_NUMBER, resourceDetails.getValueMap().get(Literals.ExtendedTeaser.CARD_NUMBER, String.class));
        caMap.put("cardDescription", resourceDetails.getValueMap().get("cardDescription", String.class));
        caMap.put(Literals.ExtendedTeaser.VALUE_FORMAT, resourceDetails.getValueMap().get(Literals.ExtendedTeaser.VALUE_FORMAT, String.class));
        cardMap.add(caMap);
      }
      return cardMap;
    }
    return cardMap;
  }

  @Override
  public List<Map<String, String>> getUnevenCardData() {
    List<Map<String, String>> cardMap = new ArrayList<>();
    Resource resource = compResource.getChild("unevenCardField");
    if (resource != null) {
      for (Resource resourceDetails : resource.getChildren()) {
        Map<String, String> caMap = new HashMap<>();
        caMap.put(Literals.ExtendedTeaser.CARD_NUMBER, resourceDetails.getValueMap().get(Literals.ExtendedTeaser.CARD_NUMBER, String.class));
        caMap.put("cardTitle", resourceDetails.getValueMap().get("cardTitle", String.class));
        caMap.put("cardSymbol", resourceDetails.getValueMap().get("cardSymbol", String.class));
        caMap.put(Literals.ExtendedTeaser.VALUE_FORMAT, resourceDetails.getValueMap().get(Literals.ExtendedTeaser.VALUE_FORMAT, String.class));
        cardMap.add(caMap);
      }
      return cardMap;
    }
    return cardMap;
  }

  @Override
  public List<Map<String, String>> getCardWithIconData() {
    List<Map<String, String>> cardMap = new ArrayList<>();
    Resource resource = compResource.getChild("cardWithIconField");
    if (resource != null) {
      for (Resource resourceDetails : resource.getChildren()) {
        Map<String, String> caMap = new HashMap<>();
        caMap.put("cardWithIconClass", resourceDetails.getValueMap().get("cardWithIconClass", String.class));
        caMap.put("cardWithIconTitle", resourceDetails.getValueMap().get("cardWithIconTitle", String.class));
        cardMap.add(caMap);
      }
      return cardMap;
    }
    return cardMap;
  }

  @Override
  public List<Map<String, String>> getCardWithImageData() {
    List<Map<String, String>> cardMap = new ArrayList<>();
    Resource resource = compResource.getChild("cardWithImageField");
    if (resource != null) {
      for (Resource resourceDetails : resource.getChildren()) {
        Map<String, String> caMap = new HashMap<>();
        caMap.put("title", resourceDetails.getValueMap().get("title", String.class));
        caMap.put("lightThemeImage", resourceDetails.getValueMap().get("lightThemeImage", String.class));
        caMap.put("altForLight", resourceDetails.getValueMap().get("altForLight", String.class));
        caMap.put("darkThemeImage", resourceDetails.getValueMap().get("darkThemeImage", String.class));
        caMap.put("altForDark", resourceDetails.getValueMap().get("altForDark", String.class));
        caMap.put("width", resourceDetails.getValueMap().get("width", String.class));
        caMap.put("height", resourceDetails.getValueMap().get("height", String.class));
        caMap.put("disableLazyLoading", resourceDetails.getValueMap().get("disableLazyLoading", String.class));
        cardMap.add(caMap);
      }
      return cardMap;
    }
    return cardMap;
  }

  @Override
  public String getHeadingType() {
    return type;
  }

  @Override
  public String getFileImage() {
    return fileImage;
  }

  @Override
  public String getAltText() {
    return altText;
  }

  @Override
  public String getEnableNofollow() {
    return enableNofollow;
  }
  @Override
  public String getImageTitle() {
    return imageTitle;
  }

  @Override
  public String getHeight() {
    return heightForImage;
  }

  @Override
  public String getWidth() {
    return widthForImage;
  }

  @Override
  public String getDisableLazyLoading() {
    return disableLazyLoading;
  }

  public String isCardVariantOption() {
    return cardVariantOption;
  }

  @Override
  public String getClassName() {
    return className;
  }

  @Override
  public String getActionContainerClassName() {
    return actionContainerClassName;
  }

  @PostConstruct
  public void init() {
    this.compResource = request.getResource();
  }
}