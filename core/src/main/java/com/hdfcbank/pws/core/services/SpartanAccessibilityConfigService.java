package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;
import org.apache.sling.api.resource.ResourceResolver;

import javax.jcr.RepositoryException;

/**
 * @author Dimple.Baroliya on 03-02-2025.
 * @project adobe-summit-apk-generator
 */
public interface SpartanAccessibilityConfigService {

  String[] getAccessibilityConfigPath();

  String getAccessibilityConfigPath(String identifier);

  JsonObject getNodePropertiesData(ResourceResolver resourceResolver, String path);

  void updateNodeProperties(ResourceResolver resourceResolver, String path, JsonObject propertiesObj)
      throws RepositoryException;
}