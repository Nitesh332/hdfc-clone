package com.hdfcbank.pws.core.servlets;

import com.google.gson.JsonSyntaxException;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.SpartanAccessibilityConfigService;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.ServiceException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.RepositoryException;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.IOException;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * @author Dimple.Baroliya on 03-02-2025.
 * @project adobe-summit-apk-generator
 */
@Component(service = Servlet.class, property = {
    "sling.servlet.methods=GET",
    "sling.servlet.methods=POST",
    "sling.servlet.resourceTypes=/apps/spartanAccessibility"
})
@SuppressWarnings("CQRules:CQBP-71")
public class SpartanAccessibilityServlet extends SlingAllMethodsServlet {

  private static final Logger LOGGER = LoggerFactory.getLogger(SpartanAccessibilityServlet.class);

  @Reference
  transient SpartanAccessibilityConfigService configService;

  @Reference
  transient ResourceHelper resourceHelper;

  @Override
  protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)
      throws ServletException, IOException {
    ResourceResolver resourceResolver = null;
    try {
      resourceResolver = resourceHelper.getResourceResolver();
      response.setContentType("application/json");
      String identifier =request.getRequestPathInfo().getSelectorString();
      if (Objects.isNull(identifier)) {
        throw new ServiceException("identifier is null");
      }
      String configPath = configService.getAccessibilityConfigPath(identifier);
      JsonObject propObj = configService.getNodePropertiesData(resourceResolver, configPath);
      if (propObj.size() > 0) {
        JsonObject respObj = new JsonObject();
        respObj.addProperty(Literals.STATUS, "SUCCESS");
        respObj.addProperty(Literals.MESSAGE, "");
        respObj.add("data", propObj);
        response.getWriter().write(respObj.toString());
      } else {
        throw new ServiceException("respObj is empty");
      }

    } catch (IOException e) {
      LOGGER.error("An exception occurred", e);
      response.setStatus(500);
      JsonObject responseObj = new JsonObject();
      responseObj.addProperty(Literals.STATUS, "FAILURE");
      responseObj.addProperty(Literals.MESSAGE, "Internal Server Error");
      responseObj.add("data", new JsonObject());
      response.getWriter().write(responseObj.toString());

    } finally {
      if (Objects.nonNull(resourceResolver) && resourceResolver.isLive()) {
        resourceResolver.close();
      }
    }
  }

  @Override
  protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
    ResourceResolver resourceResolver = null;
    try {
      response.setContentType("application/json");
      String requestStr = request.getReader().lines().collect(Collectors.joining());
      JsonObject propertyObj = JsonParser.parseString(requestStr).getAsJsonObject();
      if (!propertyObj.has("identifier")) {
        throw new ServiceException("identifier is not defined in the request");
      }
      String identifier = propertyObj.get("identifier").getAsString();
      JsonObject configDataObj = propertyObj.get("configData").getAsJsonObject();
      if (Objects.isNull(configDataObj)) {
        throw new ServiceException("configDataObj is null");
      }
      resourceResolver = resourceHelper.getResourceResolver();
      String configPath = configService.getAccessibilityConfigPath(identifier);
      configService.updateNodeProperties(resourceResolver, configPath, configDataObj);
      JsonObject respObj = new JsonObject();
      respObj.addProperty(Literals.STATUS, "SUCCESS");
      respObj.addProperty(Literals.MESSAGE, "Properties updated Successfully.");
      respObj.add("data", new JsonObject());
      response.getWriter().write(respObj.toString());

    } catch (JsonSyntaxException | RepositoryException  e) {
      LOGGER.error("An exception occurred", e);
      response.setStatus(500);
      JsonObject responseObj = new JsonObject();
      responseObj.addProperty(Literals.STATUS, "FAILURE");
      responseObj.addProperty(Literals.MESSAGE, "Internal Server Error");
      responseObj.add("data", new JsonObject());
      response.getWriter().write(responseObj.toString());
    } finally {
      if (Objects.nonNull(resourceResolver) && resourceResolver.isLive()) {
        resourceResolver.close();
      }
    }
  }
}