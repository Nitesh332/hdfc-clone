package com.housingdevelopmentfinancecorp.core.utils;

import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import org.apache.commons.lang.StringEscapeUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Value;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.function.Function;

public class CheckPropertyUtils {
    private static Logger log = LoggerFactory.getLogger(CheckPropertyUtils.class);
    public static String getDataValue(Node contentNode, String keyName) {
        try {
            if (contentNode.hasProperty(keyName)) {
                return contentNode.getProperty(keyName).getString().replace("&amp;", "&").replace("&quot;", "\"");
            }
        } catch (RepositoryException e) {
            log.error(Literals.Response.GET_DATA_VALUE, e.getMessage());
        }
        return "";
    }
    public static String getEscapeUtilsValue(Node contentNode, String keyName) {
        try {
            if (contentNode.hasProperty(keyName)) {
                return StringEscapeUtils.escapeHtml(contentNode.getProperty(keyName).getString());
            }
        } catch (RepositoryException e) {
            log.error(Literals.Response.GET_DATA_VALUE, e.getMessage());
        }
        return "";
    }
    public static List getMultiValue(Node contentNode, String keyName) {
        try {
            if (contentNode.hasProperty(keyName)) {
                Value[] secondaryMenuValue = contentNode.getProperty(keyName)
                        .getValues();
                List<String> secondaryMenuList = new ArrayList<>();
                for (int i = 0; i < secondaryMenuValue.length; i++) {
                    secondaryMenuList.add(secondaryMenuValue[i].getString().replace("<p>", "")
                            .replace("</p>", "").replace("<br>", ""));
                }
                return secondaryMenuList;
            } else {
                return Collections.<String>emptyList();
            }
        } catch (RepositoryException e) {
            log.error(Literals.Response.GET_DATA_VALUE, e.getMessage());
        }
        return Collections.<String>emptyList();
    }
    public static String checkDefaultStringValue(String key, String defaultValue) {
        return key.isEmpty() ? defaultValue : key;
    }
    public static Integer checkDefaultIntegerValue(String key, int defaultValue) {
        return key.isEmpty() ? defaultValue : Integer.parseInt(key);
    }
    public static double checkDefaultDoubleValue(String key, double defaultValue) {
        return key.isEmpty() ? defaultValue : Integer.parseInt(key);
    }
    public static void checkFieldEmpty( String key,String msg) throws ValidationException {
        if (key.isEmpty()) {
            throw new ValidationException(msg, -1);
        }
    }
    public static void validateField(String fieldName, String value, Function<String, Boolean> validationFunction)throws ValidationException  {
        if (value.isEmpty() || !validationFunction.apply(value)) {
            throw new ValidationException("Invalid " + fieldName, -1);
        }
    }
}
