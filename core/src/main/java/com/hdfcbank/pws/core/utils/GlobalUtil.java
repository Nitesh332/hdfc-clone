package com.hdfcbank.pws.core.utils;

import com.hdfcbank.pws.core.caconfig.GlobalCollection;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.caconfig.ConfigurationBuilder;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;


/**
 * class for GlobalUtil
 */
@Component(service = GlobalUtil.class, immediate = true)
public class GlobalUtil {
    private static final Logger log = LoggerFactory.getLogger(GlobalUtil.class);
    /**
     * This method is used to Replace placeholders in the given text with global variables defined in the resource.
     *
     * @param resource The resource containing the global variables.
     * @param text     The text in which the placeholders will be replaced.
     * @return The modified text with replaced global variables.
     */
    public String replaceWithGlobalVariable(final Resource resource, String text) {
        if (resource != null && null != text && text.contains("%$$")) {
            String rootPath = HdfcPwsConstants.GLOBAL_VARIABLE_ROOT_PATH;
            ResourceResolver resourceResolver = resource.getResourceResolver();
            Resource contentResource = resourceResolver.getResource(rootPath);
            Collection<GlobalCollection> caGlobalCollection = contentResource
                    .adaptTo(ConfigurationBuilder.class).asCollection(GlobalCollection.class);
            Iterator<GlobalCollection> iterator = caGlobalCollection.iterator();
            while (iterator.hasNext()) {
                GlobalCollection caGlobalDefinition = iterator.next();
                if (text.contains("%$$" + caGlobalDefinition.key().trim() + "$$%")) {
                    text = StringUtils.replace(text,
                            "%$$" + caGlobalDefinition.key().trim() + "$$%",
                            caGlobalDefinition.value());
                }
            }
        }
        return text;
    }



    public static Map<String, List<Map<String, Object>>> categoriesData(Map<String, Object> fragmentData, List<Map<String, Object>> fragmentDatalist, Map<String, List<Map<String, Object>>> categoryMap, String value) {
        if (fragmentData.containsKey(value)) {
            fragmentDatalist.add(fragmentData);
            if (!categoryMap.containsKey(fragmentData.get(value).toString())) {
                categoryMap.put(fragmentData.get(value).toString(), fragmentDatalist);
            } else {
                List<Map<String, Object>> fragmentDataList = categoryMap.get(fragmentData.get(value).toString());
                fragmentDataList.add(fragmentData);
                categoryMap.put(fragmentData.get(value).toString(), fragmentDataList);
            }
        }

        if(fragmentData.containsKey("all")&&fragmentData.get("all").toString().equalsIgnoreCase("true")){
            List<Map<String, Object>> fragmentCfData=new LinkedList<>();
            fragmentCfData.add(fragmentData);
            if (!categoryMap.containsKey("All")) {
                categoryMap.put("All", fragmentCfData);
            } else {
                List<Map<String, Object>> fragmentDataList = categoryMap.get("All");
                fragmentDataList.add(fragmentData);
                categoryMap.put("All", fragmentDataList);
            }
        }
        return categoryMap;
    }

    public static String getDateStringByTimeZone(String format, String date)
            throws IllegalArgumentException, NullPointerException {

        String outputDateString = "";
        try {
            // Create a SimpleDateFormat object for parsing the input date
            SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd");

            // Create a SimpleDateFormat object for formatting the output date
            SimpleDateFormat outputFormat = new SimpleDateFormat(format);
            // Parse the input date string to a Date object
            Date inputDate = inputFormat.parse(date);

            // Format the Date object to the desired output format
            outputDateString = outputFormat.format(inputDate);
        } catch (ParseException e) {
            log.error("Error parsing date:{} ", e.getMessage());
        }
        return outputDateString;
    }
    public static String convertToTitleCase(String input) {
        StringBuilder titleCase = new StringBuilder();
        boolean nextTitleCase = true;

        for (char c : input.toCharArray()) {
            if (Character.isSpaceChar(c) || c == '-') {
                if (c == '-') {
                    titleCase.append(' ');
                }

                nextTitleCase = true;
            } else if (nextTitleCase) {
                c = Character.toTitleCase(c);
                nextTitleCase = false;
            } else {
                c = Character.toLowerCase(c);
            }
            if (c != '-') {
                titleCase.append(c);
            }
        }

        return titleCase.toString();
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
    public static String checkIntValue (String[] a){
        String lastPathComponent="0";
        if(!a[a.length - 1].isEmpty()&&a.length!=1) {
            lastPathComponent = a[a.length - 1];
        }
        return lastPathComponent;
    }
    public static String convertToTitleSmallCase(String input) {
        StringBuilder titleCase = new StringBuilder();
        for (char c : input.trim().toCharArray()) {
            if (Character.isSpaceChar(c) || c == ' '||c=='_') {
                if (c == ' '||c=='_') {
                    titleCase.append('-');
                }
            } else {
                c = Character.toLowerCase(c);
            }
            if (c!=' '&&c!='_') {
                titleCase.append(c);
            }
        }

        return titleCase.toString();
    }
}


