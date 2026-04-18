package com.housingdevelopmentfinancecorp.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;
import com.adobe.cq.dam.cfm.FragmentTemplate;
import com.housingdevelopmentfinancecorp.core.services.CreateContentFragmentService;
import com.housingdevelopmentfinancecorp.core.services.ReplicationService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvException;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.housingdevelopmentfinancecorp.core.servlets.PageGenerationServlet.convertToSmallCase;

@Component(service = CreateContentFragmentService.class, immediate = true)
public class CreateContentFragmentServiceImpl implements CreateContentFragmentService {
    @Reference
    public
    ResourceHelper resourceHelper;

    @Reference
    ReplicationService replicationService;

    @Override
    public String storeCSVDataContentFragment(CSVReader csvReader, String rootPath, String modelContentFragmentPath, String propertyName, Boolean requestVariations) {
        List<String> list = new ArrayList<>();
        Session session=null;
        ResourceResolver   resourceResolver = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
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
                String fragmentName = convertToSmallCase(values[p]);
                Node rootNode = session.getNode(rootPath);
                if(rootNode.hasNode(fragmentName)){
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
                resourceResolver.commit();
                String[] myArray = new String[1];
                myArray[0]=rootPath+"/"+fragmentName;
                replicationService.replicatePageContent(myArray);
            }


        } catch (IOException | ContentFragmentException | CsvException | RepositoryException | LoginException  e) {
        return e.toString();
        } finally {
            if (resourceResolver!=null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return list.toString();
    }


    public  String toCamelCase(String input) {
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
                    if(newFragment.hasElement(keyValue)) {
                        ContentElement element = newFragment.getElement(keyValue);
                        element.setContent(valueData, "text/plain");
                    }
                    map.put(keyValue, valueData);
                }
            }
            return map;
        }


}
