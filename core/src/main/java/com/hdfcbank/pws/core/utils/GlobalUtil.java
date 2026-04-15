package com.hdfcbank.pws.core.utils;

import com.google.gson.JsonArray;
import com.hdfcbank.pws.core.caconfig.CardsCollection;
import com.hdfcbank.pws.core.caconfig.GlobalCollection;
import com.hdfcbank.pws.core.caconfig.InterestRateCollection;
import com.hdfcbank.pws.core.caconfig.LoansCollection;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.commons.lang3.StringUtils;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.caconfig.ConfigurationBuilder;
import org.osgi.service.component.annotations.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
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
    @SuppressWarnings("java:S3776")
    public String replaceWithGlobalVariable(final Resource resource, String text) {
        if (resource != null && null != text && text.contains("%$$")) {
            String rootPath = HdfcPwsConstants.GLOBAL_VARIABLE_ROOT_PATH;
            ResourceResolver resourceResolver = resource.getResourceResolver();
            Resource contentResource = resourceResolver.getResource(rootPath);

            Collection<GlobalCollection> caGlobalCollection = contentResource
                    .adaptTo(ConfigurationBuilder.class)
                    .asCollection(GlobalCollection.class);

            Collection<InterestRateCollection> caInterestRateCollection = contentResource
                    .adaptTo(ConfigurationBuilder.class)
                    .asCollection(InterestRateCollection.class);

            Collection<CardsCollection> caCardsCollection = contentResource
                    .adaptTo(ConfigurationBuilder.class)
                    .asCollection(CardsCollection.class);
            Collection<LoansCollection> caLoansCollection = contentResource
                    .adaptTo(ConfigurationBuilder.class)
                    .asCollection(LoansCollection.class);

            Iterator<GlobalCollection> globalIterator = caGlobalCollection.iterator();
            Iterator<InterestRateCollection> interestRateIterator = caInterestRateCollection.iterator();
            Iterator<CardsCollection> cardsIterator  = caCardsCollection.iterator();
            Iterator<LoansCollection> loansIterator  = caLoansCollection.iterator();

            while (globalIterator.hasNext()) {
                GlobalCollection caGlobalDefinition = globalIterator.next();
                if (text.contains("%$$" + caGlobalDefinition.key().trim() + "$$%")) {
                    text =  StringUtils.replace(text,
                            "%$$" + caGlobalDefinition.key().trim() + "$$%",
                            caGlobalDefinition.value());
                }
            }

            while (interestRateIterator.hasNext()) {
                InterestRateCollection caInterestRateDefinition = interestRateIterator.next();
                if (text.contains("%$$" + caInterestRateDefinition.key().trim() + "$$%")) {
                    text = StringUtils.replace(text,
                            "%$$" + caInterestRateDefinition.key().trim() + "$$%",
                            caInterestRateDefinition.value());
                }
            }

            while (cardsIterator.hasNext()) {
                CardsCollection caCardsDefinition = cardsIterator.next();
                if (text.contains("%$$" + caCardsDefinition.key().trim() + "$$%")) {
                    text = StringUtils.replace(text,
                            "%$$" + caCardsDefinition.key().trim() + "$$%",
                            caCardsDefinition.value());
                }
            }
            while (loansIterator.hasNext()) {
                LoansCollection caLoansDefinition = loansIterator.next();
                if (text.contains("%$$" + caLoansDefinition.key().trim() + "$$%")) {
                    text = StringUtils.replace(text,
                            "%$$" + caLoansDefinition.key().trim() + "$$%",
                            caLoansDefinition.value());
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
        if (StringUtils.isBlank(format)) {
            return outputDateString;
        }
        SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd");
        Date inputDate = safeParseDate(date, inputFormat, "date");
        if (inputDate != null) {
            SimpleDateFormat outputFormat = new SimpleDateFormat(format);
            outputDateString = outputFormat.format(inputDate);
        }
        return outputDateString;
    }


    public static Date safeParseDate(String dateValue, SimpleDateFormat parser, String fieldName) {
        if (StringUtils.isBlank(dateValue) || parser == null) {
            return null;
        }
        try {
            parser.setLenient(false);
            return parser.parse(dateValue.trim());
        } catch (ParseException e) {
            log.warn("Invalid date value for {}: {}",
                    StringUtils.defaultIfBlank(fieldName, "date"), dateValue);
            return null;
        }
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

    public static String checkNodeProperty(Node node, String nodePropertyValue) throws RepositoryException {
        String value = "";
        if (Objects.nonNull(node) && (node.hasProperty(nodePropertyValue))) {
                value = node.getProperty(nodePropertyValue).getString();

        }
        return value;
    }
    public static String formatURL(JsonArray jsonArray, String pagePath, String replaceValue) {
        String value = "";
        for (int i = 0; i < jsonArray.size(); i++) {
            String data = jsonArray.get(i).getAsString();
            if (pagePath.startsWith(data)) {
                value = pagePath.replace(data, replaceValue);
                break;
            }
        }
        return value;
    }
}