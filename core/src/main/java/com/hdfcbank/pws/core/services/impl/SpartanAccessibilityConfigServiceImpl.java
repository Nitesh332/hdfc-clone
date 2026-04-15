package com.hdfcbank.pws.core.services.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.hdfcbank.pws.core.services.SpartanAccessibilityConfigService;

import com.google.gson.JsonObject;
import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.util.Map;
import java.util.Objects;

/**
 * @author Dimple.Baroliya on 03-02-2025.
 * @project adobe-summit-apk-generator
 */
@Component(service = SpartanAccessibilityConfigService.class, immediate = true)
@Designate(ocd = SpartanAccessibilityConfigServiceImpl.Config.class)
public class SpartanAccessibilityConfigServiceImpl implements SpartanAccessibilityConfigService {

  private static final Logger LOGGER = LoggerFactory.getLogger(SpartanAccessibilityConfigServiceImpl.class);

  private String[] accessibilityConfigPath;

  @Override
  public String[] getAccessibilityConfigPath() {
    return accessibilityConfigPath.clone();
  }

  @Override
  public String getAccessibilityConfigPath(String identifier) {
    for (String config : accessibilityConfigPath) {
      String key = config.split("~")[0];
      if (key.equals(identifier)) {
        return config.split("~")[1];
      }
    }
    return StringUtils.EMPTY;
  }

  @Override
  public JsonObject getNodePropertiesData(ResourceResolver resourceResolver, String path) {
    JsonObject propertyObj = new JsonObject();
    Resource resource = resourceResolver.getResource(path);
    LOGGER.info("resource: {}", resource);
    LOGGER.info("path: {}", path);
    if (Objects.nonNull(resource)) {
      Resource childResource = resource.getChild(JcrConstants.JCR_CONTENT);
      if (Objects.nonNull(childResource)) {
        childResource.getValueMap().entrySet().iterator().forEachRemaining(prop -> {
          if (!prop.getKey().equals(JcrConstants.JCR_PRIMARYTYPE)) {
            propertyObj.addProperty(prop.getKey(), prop.getValue().toString());
          }
        });
        return propertyObj;
      }
      throw new ServiceException("Child Resource is empty");
    }
    throw new ServiceException("Resource is empty");
  }

  @Override
  public void updateNodeProperties(ResourceResolver resourceResolver, String path, JsonObject propertiesObj)
      throws RepositoryException {
    Session session = resourceResolver.adaptTo(Session.class);
    LOGGER.info("session: {}", session);
    LOGGER.info("path: {}", path);
    if (Objects.nonNull(session) && session.itemExists(path)) {
      Node node = session.getNode(path);
      if (node.hasNode(JcrConstants.JCR_CONTENT)) {
        Node jcrNode = node.getNode(JcrConstants.JCR_CONTENT);
        for (Map.Entry<String, ?> ele : propertiesObj.entrySet()) {
          if (jcrNode.hasProperty(ele.getKey())) {
            jcrNode.setProperty(ele.getKey(), ele.getValue().toString());
          } else {
            LOGGER.info("Property not found: {}", ele.getKey());
          }
        }
        session.save();
      } else {
        throw new ServiceException("JCR Path does not exist.");
      }

    } else {
      throw new ServiceException("Path does not exist.");
    }
  }

  @Modified
  @Activate
  public void activate(Config config) {
    this.accessibilityConfigPath = config.accessibility_config_path();

  }

  @ObjectClassDefinition(name = "Spartan Apk: Accessibility Configuration")
  @interface Config {
    @SuppressWarnings("java:S100")
    @AttributeDefinition(name = "Accessibility Config Path", description = "Provide the config path with identifiers separated by the '~' sign. Ex - sitemap~/content/demo/config")
    String[] accessibility_config_path() default {};

  }
}