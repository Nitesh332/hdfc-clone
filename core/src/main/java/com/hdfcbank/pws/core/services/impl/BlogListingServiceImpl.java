package com.hdfcbank.pws.core.services.impl;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.commons.JsonUtility;
import com.hdfcbank.pws.core.config.PWSWebConfig;
import com.hdfcbank.pws.core.services.BlogListingService;
import com.hdfcbank.pws.core.services.HttpService;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.GlobalUtil.getDateStringByTimeZone;

@Component(service = BlogListingService.class, immediate = true)
public class BlogListingServiceImpl implements BlogListingService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    private HttpService httpService;

    @Reference
    private PWSWebConfig pwsWebConfig;

    @Override
    public List<Map<String, Object>> getCategory(List<String> category, List<String> subCategory, List<String> tags, List<String> type, String limits) {
        JsonObject response = new JsonObject();
        if (Objects.nonNull(httpService)) {
            Map<String, String> map = new LinkedHashMap<>();
            map.put("Authorization", "Basic " + pwsWebConfig.getAuthorizationKey());
            response = httpService.executeHTTPCall("GET", "", pwsWebConfig.getBlogListingURL(), map);
        }
        log.debug("GraphQL Response : {}", response);
        Gson gson = new Gson();
        JsonObject jsonObject = gson.fromJson(response.get("response").getAsString(), JsonObject.class);
        JsonObject blogListingObject = jsonObject.get("data").getAsJsonObject().get("blogsList").getAsJsonObject();
        Map<String, Object> map = new LinkedHashMap<>();
        createMap(map, category, "category");
        createMap(map, subCategory, "subCategory");
        createMap(map, tags, "tags");
        createMap(map, type, "type");
        return filterJSON(blogListingObject, map, limits);


    }

    public static List<Map<String, Object>> filterJSON(JsonObject jsonData, Map<String, Object> map, String limits) {
        List<Map<String, Object>> mapList = new ArrayList<>();
        JsonArray itemsArray = jsonData.getAsJsonArray("items");
        int i = 1;
        for (JsonElement element : itemsArray) {
            JsonObject item = element.getAsJsonObject();

            // Apply filters
            if (filterMap(item, map)) {
                // Construct map for the filtered item
                Map<String, Object> mapData = new LinkedHashMap<>(item.entrySet().size());
                for (Map.Entry<String, JsonElement> entry : item.entrySet()) {
                    if (entry.getKey().equalsIgnoreCase("dateAndTime")) {
                            mapData.put(entry.getKey(), getDateStringByTimeZone("MMM dd, yyyy", entry.getValue().getAsString()));
                    } else if (entry.getKey().equalsIgnoreCase("tags")) {

                        mapData.put(entry.getKey(), addResponseArray(entry.getValue()));
                    } else if (entry.getKey().equalsIgnoreCase("cardImage")) {
                        mapData.put(entry.getKey(), convertIntoArray(entry.getValue()));
                    } else if (entry.getKey().equalsIgnoreCase("redirection") || entry.getKey().equalsIgnoreCase("desktopImage") || entry.getKey().equalsIgnoreCase("tabViewImage") || entry.getKey().equalsIgnoreCase("mobileViewImage") || entry.getKey().equalsIgnoreCase("main")) {
                        if (!entry.getValue().isJsonNull()) {
                            String redirection = JsonUtility.getIfJsonPrimitive.apply(entry.getValue().getAsJsonObject().get("_path")).getAsString();
                            mapData.put(entry.getKey(), redirection);
                        }
                    } else if (entry.getKey().equalsIgnoreCase("description")) {
                        if (!entry.getValue().isJsonNull()) {
                            String description = JsonUtility.getIfJsonPrimitive.apply(entry.getValue().getAsJsonObject().get("html")).getAsString();
                            mapData.put(entry.getKey(), description);
                        }
                    } else {
                        mapData.put(entry.getKey(), entry.getValue());
                    }

                }
                mapList.add(mapData);
                if (!limits.isEmpty() && Integer.parseInt(limits) == i) {
                    break;
                }
                i++;
            }
        }

        return mapList;
    }

    private static boolean containsTag(JsonArray tagsArray, String tag) {
        for (JsonElement tagItem : tagsArray) {
            if (tagItem.isJsonPrimitive() && tagItem.getAsString().equals(tag)) {
                return true;
            }
        }
        return false;
    }


    public static Map<String, Object> createMap(Map<String, Object> map, List<String> category, String value) {
        if (!category.isEmpty()) {
            List<String> response = new ArrayList<>();
            for (int i = 0; i < category.size(); i++) {
                if (value.equalsIgnoreCase("type")) {
                    String[] parts = category.get(i).split("/");
                    String lastValue = parts[parts.length - 1];
                    response.add(convertToTitleCase(lastValue));
                }
            }
            if (value.equalsIgnoreCase("type")) {
                map.put(value, response);
            } else {
                map.put(value, category);
            }
        }
        return map;
    }

    public static Boolean filterMap(JsonObject item, Map<String, Object> objectMap) {
        boolean value = false;
        if (!objectMap.isEmpty()) {
            for (String key : objectMap.keySet())
                if (item.has(key)) {
                    if (item.get(key).isJsonArray()) {
                        JsonArray tagsArray = item.get(key).getAsJsonArray();
                        List<String> list = (List<String>) objectMap.get(key);
                        for (String tag : list) {
                            if (containsTag(tagsArray, tag)) {
                                value = true;
                                break;
                            } else {
                                value = false;
                            }
                        }
                        if (!value) {
                            return false;
                        }
                    }
                } else {
                    String tag = item.get(key).getAsString();
                    if (objectMap.get(key).toString().equalsIgnoreCase(tag)) {
                        value = true;
                    } else {
                        return false;
                    }
                }
        } else {
            return true;
        }
        return value;
    }

    public static JsonArray addResponseArray(JsonElement jsonElement) {
        JsonArray jsonArray = jsonElement.getAsJsonArray();
        JsonArray responseArray = new JsonArray();
        for (int i = 0; i < jsonArray.size(); i++) {
            String[] parts = jsonArray.get(i).getAsString().split("/");
            String lastValue = parts[parts.length - 1];
            responseArray.add(convertToTitleCase(lastValue));
        }
        return responseArray;
    }

    public static JsonArray convertIntoArray(JsonElement jsonElement) {
        JsonArray jsonArray = jsonElement.getAsJsonArray();
        JsonArray response = new JsonArray();

        // Iterate over the input jsonArray
        jsonArray.forEach(element -> {
            if (element.isJsonObject()) {
                JsonObject obj = element.getAsJsonObject();
                if (obj.has("_path")) {
                    response.add(obj.get("_path").getAsString());
                }
            }
        });

        return response;
    }

}
