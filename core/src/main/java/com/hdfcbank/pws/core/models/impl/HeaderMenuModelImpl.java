package com.hdfcbank.pws.core.models.impl;

import com.day.cq.dam.api.DamConstants;
import com.hdfcbank.pws.core.models.HeaderMenuModel;
import com.hdfcbank.pws.core.services.HeaderMenuDetailsService;

import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.annotation.PostConstruct;
import javax.inject.Inject;
import java.util.*;

@Model(adaptables = {
    SlingHttpServletRequest.class }, adapters = HeaderMenuModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class HeaderMenuModelImpl implements HeaderMenuModel {

  Logger logger = LoggerFactory.getLogger(this.getClass());

  @Inject
  public String levelFiveData;

  @ValueMapValue
  String dataRefrence;

  @Inject
  String dataRefrenceQuickLink;

  @Self
  SlingHttpServletRequest request;
  @OSGiService
  HeaderMenuDetailsService headerMenuDetailsService;
  Map<String, List<Map<String, Object>>> headerLoanProductModel = new LinkedHashMap<>();

  Map<String, Object> headerCFModelData = new LinkedHashMap<>();

  List<Map<String, String>> firstLevelMenu;
  List<Map<String, String>> secondLevelMenu;
  List<Map<String, String>> thirdLevelMenu;
  @OSGiService
  ResourceHelper resourceHelper;

  @PostConstruct
  public void init() {
    if (Objects.nonNull(dataRefrenceQuickLink)) {
      dataRefrence = dataRefrenceQuickLink;
    }
    if (Objects.nonNull(this.levelFiveData)) {
      this.firstLevelMenu = new ArrayList<>();
      this.secondLevelMenu = new ArrayList<>();
      this.thirdLevelMenu = new ArrayList<>();
      List<Map<String, String>> listOfMap = convertStringToListOfMap(this.levelFiveData);
      for (int menuIndex = 0; menuIndex < listOfMap.size(); menuIndex++) {
        if (menuIndex % 3 == 0) {
          this.firstLevelMenu.add(listOfMap.get(menuIndex));
        } else if (menuIndex % 3 == 1) {
          this.secondLevelMenu.add(listOfMap.get(menuIndex));
        } else {
          this.thirdLevelMenu.add(listOfMap.get(menuIndex));
        }
      }
    }
  }

  public static List<Map<String, String>> convertStringToListOfMap(String str) {
    List<Map<String, String>> listOfMap = new LinkedList<>();
    String[] mapElements = str.split("}, \\{"); // Splitting the string at each map element

    for (String element : mapElements) {
      // Removing unnecessary characters from the map element
      String cleanedElement = element.replace("{", "").replace("}", "");

      // Splitting the cleaned element into key-value pairs
      String[] keyValuePairs = cleanedElement.split(", ");

      // Creating a new map to store the key-value pairs
      Map<String, String> map = new LinkedHashMap<>();

      for (String pair : keyValuePairs) {
        // Splitting each key-value pair into key and value
        String[] keyValue = pair.split("=");

        // Adding the key-value pair to the map
        if (keyValue.length > 1) {
          map.put(keyValue[0].trim(), keyValue[1].trim());
        } else if (Objects.nonNull(keyValue[0])) {
          map.put(keyValue[0].trim(), "");
        }
      }

      // Adding the map to the list
      listOfMap.add(map);
    }

    return listOfMap;
  }

  @Override
  public Map<String,Object> getContentFragmentData() {
    return headerMenuDetailsService.getContentFragmentData(dataRefrence,"");
  }

  @Override
  public Map<String, Object> getFooterCFData() {
    return headerMenuDetailsService.getFooterCFData(dataRefrence,"");
  }

  @Override
  public Map<String, Object> getHeaderCFData() {
    return headerMenuDetailsService.getHeaderCFData(dataRefrence,request.getPathInfo());
  }
  @Override
  public List<Map<String, String>> getFirstLevelMenu() {
    return firstLevelMenu;
  }

  @Override
  public List<Map<String, String>> getSecondLevelMenu() {
    return secondLevelMenu;
  }

  @Override
  public List<Map<String, String>> getThirdLevelMenu() {
    return thirdLevelMenu;
  }
  @Override
  public Map<String, Object> getDataRefrence() {
    ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
    Resource resource=  resourceResolver.getResource(dataRefrence);
    if(resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)){
      return headerMenuDetailsService.getHeaderCFData(dataRefrence,request.getPathInfo());
    }else {
      return headerMenuDetailsService.getContentFragmentData(dataRefrence,"");
    }

  }
}