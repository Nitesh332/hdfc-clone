package com.hdfcbank.pws.core.services.impl;

import java.io.IOException;
import java.util.*;
import java.util.regex.Pattern;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.hdfcbank.pws.core.services.CreateContentFragmentService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;

@Component(service = CreateContentFragmentService.class, immediate = true)
public class CreateContentFragmentServiceImpl implements CreateContentFragmentService {
    @Reference
    public ResourceHelper resourceHelper;

    private static final Pattern generalScriptPattern =Pattern.compile("^[^<>@!{}]*$");

    @Override
    public JsonArray storeCSVDataContentFragment(CSVReader csvReader, String rootPath,String modelContentFragmentPath, String propertyName, Boolean requestVariations) {
        List<String> list = new ArrayList<>();
        Session session = null;
        ResourceResolver resourceResolver = null;
        JsonArray jsonArray=new JsonArray();
        try {
            resourceResolver = resourceHelper.getResourceResolver();

            Resource templateOrModelRsc = resourceResolver.getResource(modelContentFragmentPath);
            session = resourceResolver.adaptTo(Session.class);
            FragmentTemplate tpl = templateOrModelRsc.adaptTo(FragmentTemplate.class);
            ContentFragment newFragment = null;
            List<String[]> rows = csvReader.readAll();
            if (rows.isEmpty()) {
                return null;
            }
            String fragmentName="";
            String[] key = rows.get(0);
            int p = findIndexOfArray(key, propertyName);
            rows.remove(0);
            int j = 0;

            for (String[] values : rows) {
                fragmentName = values[p];
                if (!hasEmpty(values)&&doAllAddressesMatch(values)) {
                    String geographicalState=values[6];
                    String city=values[3];
                    String path=rootPath+"/"+geographicalState+"/"+city;
                    createFolderPath(session,path);
                    Resource cfParentResource = resourceResolver.resolve(path);
                    Node rootNode = session.getNode(path);
                    String fragmentCFName=convertToSmallCase(fragmentName);
                    removeContentFragment(rootNode,fragmentCFName,session);
                    if (Boolean.TRUE.equals(requestVariations)) {
                        if (j < 1) {
                            newFragment = tpl.createFragment(cfParentResource,fragmentCFName, fragmentName);
                        }
                        if (j >= 1 && newFragment != null) {
                            newFragment.createVariation(values[1],fragmentCFName, fragmentName);
                        }
                    } else {
                        newFragment = tpl.createFragment(cfParentResource, fragmentCFName, fragmentName);
                    }

                    j++;
                    list.add(setValueInContentFragment(values, key, newFragment).toString());
                    resourceResolver.commit();
                }else {
                    JsonObject jsonObject=new JsonObject();
                    jsonObject.addProperty(fragmentName,"This Branch Filed was empty");
                    for (int i = 0; i < values.length; i++) {
                        String keyValue = key[i];
                        String valueData = values[i];
                        if(valueData.isEmpty()){
                            jsonObject.addProperty(keyValue,"This value is empty");
                        }
                    }
                    jsonArray.add(jsonObject);
                }
            }
        } catch (IOException | ContentFragmentException | CsvException | RepositoryException e) {
            JsonArray responseArray=new JsonArray();
            JsonObject jsonObject=new JsonObject();
            jsonObject.addProperty("Exception:-",e.toString());
            responseArray.add(jsonObject);
            return responseArray;
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return jsonArray;

    }

    public String toCamelCase(String input) {
        StringBuilder result = new StringBuilder();
        boolean capitalizeNext = false;

        for (char c : input.toCharArray()) {
            if (c == ' ' || c == '_') {
                capitalizeNext = true;
            } else {
                if (capitalizeNext) {
                    result.append(Character.toUpperCase(c));
                    capitalizeNext = false;
                } else {
                    result.append(Character.toLowerCase(c));
                }
            }
        }

        return result.toString();
    }

    // Helper method to find index of a string in an array
    public int findIndexOfArray(String[] array, String value) {
        for (int i = 0; i < array.length; i++) {
            if (array[i].equals(value)) {
                return i;
            }
        }
        return -1; // Return -1 if value not found
    }

    public Map<String, String>  setValueInContentFragment(String[] values, String[] key, ContentFragment newFragment)
            throws ContentFragmentException {
        Map<String, String> map = new HashMap<>();
        if (newFragment != null) {
            for (int i = 0; i < values.length; i++) {
                String keyValue = key[i];
                String valueData = values[i];
                if (newFragment.hasElement(keyValue)) {
                    if (keyValue.equalsIgnoreCase("branchName")||keyValue.equalsIgnoreCase("type")||keyValue.equalsIgnoreCase("geographicalState")||keyValue.equalsIgnoreCase("city")) {
                        if (!valueData.equalsIgnoreCase("na")) {
                            ContentElement element = newFragment.getElement(keyValue);
                            element.setContent(valueData.replaceAll("\\s+", "_"), "text/plain");
                        } else {
                            ContentElement element = newFragment.getElement(keyValue);
                            element.setContent("", "text/plain");
                        }
                    } else {
                        if (!valueData.equalsIgnoreCase("na")) {
                            ContentElement element = newFragment.getElement(keyValue);
                            element.setContent(valueData, "text/plain");
                        } else {
                            ContentElement element = newFragment.getElement(keyValue);
                            element.setContent("", "text/plain");
                        }
                    }
                }
                map.put(keyValue, valueData);
            }
        }
        return map;
    }


    public static boolean hasEmpty(String[] array) {
        return Arrays.stream(array)
                .anyMatch(item -> item == null ||
                        (item instanceof String && (item).isEmpty()));
    }
    public static boolean doAllAddressesMatch(String[] addresses) {
        for (String address : addresses) {
            if (!generalScriptPattern.matcher(address).matches()) {
                return false;
            }
        }
        return true;
    }
    public void createFolderPath(Session session, String path) throws RepositoryException {
        String[] nodes = path.split("/");
        Node currentNode = session.getRootNode();

        for (String nodeName : nodes) {
            if (nodeName.isEmpty()) {
                continue; // Skip empty parts (e.g., for leading slashes)
            }
            if (!currentNode.hasNode(nodeName)) {
                currentNode = currentNode.addNode(nodeName, "sling:Folder");
                session.save();
            } else {
                currentNode = currentNode.getNode(nodeName);
            }
        }
    }
    public static String convertToSmallCase(String input) {
        StringBuilder titleCase = new StringBuilder();
        input=input.replaceAll("[^a-zA-Z0-9]", " ").trim();
        for (char c : input.toCharArray()) {
            if (Character.isSpaceChar(c) || c == ' ') {
                if (c == ' ') {
                    titleCase.append('-');
                }
            } else {
                c = Character.toLowerCase(c);
            }
            if (c != ' ') {
                titleCase.append(c);
            }
        }

        return titleCase.toString().replaceAll("-+", "-");
    }
    public void removeContentFragment(Node rootNode,String fragmentCFName,Session session) throws RepositoryException {
        if (rootNode.hasNode(fragmentCFName)) {
            Node existingNode = rootNode.getNode(fragmentCFName);
            existingNode.remove();
            session.save();
        }
    }
}
