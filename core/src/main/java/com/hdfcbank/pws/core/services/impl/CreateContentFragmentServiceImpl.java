package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.hdfcbank.pws.core.services.CreateContentFragmentService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Component(service = CreateContentFragmentService.class, immediate = true)
public class CreateContentFragmentServiceImpl implements CreateContentFragmentService {
    @Reference
    public
    ResourceHelper resourceHelper;

    @Override
    public String storeCSVDataContentFragment(CSVReader csvReader, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations) {
        List<String> list = new ArrayList<>();
        Session session = null;
        try {
            ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
            Resource cfParentResource = resourceResolver.resolve(rootPath);
            Resource templateOrModelRsc = resourceResolver.getResource(modelContentFragmentPath);
            session = resourceResolver.adaptTo(Session.class);
            FragmentTemplate tpl = templateOrModelRsc.adaptTo(FragmentTemplate.class);
            ContentFragment newFragment = null;
            List<String[]> rows = csvReader.readAll();
            if (rows.isEmpty()) {
                return "CSV file is empty";
            }
            String[] key = rows.get(0);
            int p = findIndexOfArray(key, propertyName);
            rows.remove(0);
            int j = 0;
            for (String[] values : rows) {
                String fragmentName = values[p];
                Node rootNode = session.getNode(rootPath);
                if (rootNode.hasNode(fragmentName)) {
                    Node existingNode = rootNode.getNode(fragmentName);
                    existingNode.remove();
                    session.save();
                }
                if (Boolean.TRUE.equals(requestVariations)) {
                    if (j < 1) {
                        newFragment = tpl.createFragment(cfParentResource, fragmentName, toCamelCase(fragmentName));
                    }
                    if (j >= 1 && newFragment != null) {
                        newFragment.createVariation(values[1], toCamelCase(fragmentName), fragmentName);
                    }
                } else {
                    newFragment = tpl.createFragment(cfParentResource, fragmentName, toCamelCase(fragmentName));
                }

                j++;
                list.add(setValueInContentFragment(values, key, newFragment).toString());
            }
            resourceResolver.commit();
        } catch (IOException | ContentFragmentException | CsvException | RepositoryException e) {
            return e.toString();
        } finally {
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return list.toString();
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

    public Map<String, String> setValueInContentFragment(String[] values, String[] key, ContentFragment newFragment) throws ContentFragmentException {
        Map<String, String> map = new HashMap<>();
        if (newFragment != null) {
            for (int i = 0; i < values.length; i++) {
                String keyValue = key[i];
                String valueData = values[i];
                if (newFragment.hasElement(keyValue)) {
                    ContentElement element = newFragment.getElement(keyValue);
                    element.setContent(valueData, "text/plain");
                }
                map.put(keyValue, valueData);
            }
        }

        return map;
    }

    @Override
    public String storeCSVDataContent(String[] values, String[] keyValue, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations) {
        List<String> list = new ArrayList<>();
        Session session = null;
        String fragmentName="";
        try {
            ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            createFolderPath(session, rootPath);
            Resource cfParentResource = resourceResolver.resolve(rootPath);
            Resource templateOrModelRsc = resourceResolver.getResource(modelContentFragmentPath);

            FragmentTemplate tpl = templateOrModelRsc.adaptTo(FragmentTemplate.class);
            ContentFragment newFragment = null;

            String[] key = keyValue;
            int p = findIndexOfArray(key, propertyName);
             fragmentName = values[p].trim();
            Node rootNode = session.getNode(rootPath);
            if (rootNode.hasNode(convertToSmallCase(fragmentName.trim()))) {
                Node existingNode = rootNode.getNode(convertToSmallCase(fragmentName.trim()));
                existingNode.remove();
                session.save();
            }
            newFragment = tpl.createFragment(cfParentResource, convertToSmallCase(fragmentName.trim()), fragmentName.trim());
            list.add(setValueInContentFragment(values, key, newFragment).toString());
            resourceResolver.commit();
            Resource resource=resourceResolver.resolve(cfParentResource.getPath()+"/"+ convertToSmallCase(fragmentName.trim())+"/jcr:content/data/master");
            Node node=resource.adaptTo(Node.class);
            node.setProperty("date",dateConversion(values[6]));
            session.save();
        } catch (IOException | ContentFragmentException | RepositoryException e) {
            return e.toString();
        }
        return list.toString();
    }

    private void createFolderPath(Session session, String path) throws RepositoryException {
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

        return titleCase.toString();
    }
    public Calendar dateConversion(String date) {
        // Define the input date format
        DateTimeFormatter inputFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

        // Parse the input date string to LocalDateTime
        LocalDateTime localDateTime = LocalDateTime.parse(date, inputFormatter);

        // Specify the desired timezone (e.g., India Standard Time, which is UTC+05:30)
        ZoneId zoneId = ZoneId.of("Asia/Kolkata");

        // Convert the LocalDateTime to ZonedDateTime in the specified time zone
        ZonedDateTime zonedDateTime = localDateTime.atZone(zoneId);

        // Convert ZonedDateTime to Date
        Date dateObj = Date.from(zonedDateTime.toInstant());

        // Create a Calendar instance and set the Date object
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(dateObj);

        return calendar;
    }
}
