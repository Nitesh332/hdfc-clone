package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.GlobalUtil.getDateStringByTimeZone;

import java.time.OffsetDateTime;
import java.util.*;
import java.util.stream.Collectors;

import com.hdfcbank.pws.core.constants.Literals;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.commons.JsonUtility;
import com.hdfcbank.pws.core.config.PWSWebConfig;
import com.hdfcbank.pws.core.services.BlogListingService;
import com.hdfcbank.pws.core.services.HttpService;

@Component(service = BlogListingService.class, immediate = true)
public class BlogListingServiceImpl implements BlogListingService {
	private static final Logger log = LoggerFactory.getLogger(BlogListingServiceImpl.class);
	@Reference
	private HttpService httpService;

	@Reference
	private PWSWebConfig pwsWebConfig;
	@SuppressWarnings({"java:S1192","java:S2259","java:S3776","java:S2221"})
	@Override
	public List<Map<String, Object>> getCategory(List<String> category, List<String> subCategory, List<String> tags,
			List<String> type, String limits) {
		JsonObject response = new JsonObject();
		//create dynamic query
		StringBuilder dynamicUrl = new StringBuilder(pwsWebConfig.getBlogListingURL());
		if (category != null && !category.isEmpty()) {
			dynamicUrl.append(";category=").append(category.get(0));
		}
		if (subCategory != null && !subCategory.isEmpty()) {
			dynamicUrl.append(";subCategory=").append(subCategory.get(0));
		}
		log.info("Dynamic GraphQL URL: {}", dynamicUrl);

		if (Objects.nonNull(httpService)) {
			Map<String, String> map = new LinkedHashMap<>();
			map.put("Authorization", "Basic " + pwsWebConfig.getAuthorizationKey());
			response = httpService.executeHTTPCall("GET", "",dynamicUrl.toString(), map);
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
		List<Map<String, Object>> mapList = filterJSON(blogListingObject, map, limits);
		if (mapList.size() > 1) {
			log.info("BlogListingService categort: {}", category);
			log.info("BlogListingService subCategory: {}", subCategory);
			log.info("BlogListingService tags: {}", tags);
			log.info("BlogListingService type: {}", type);
			log.info("BlogListingService limits: {}", limits);


			log.info("Map Structure (First Entry): {}", mapList.get(0));
			log.info("List of Blog Titles: {}", mapList.stream()
					.filter(m -> m.containsKey("title") && m.get("title") != null)
					.map(m -> String.valueOf(m.get("title")))
					.collect(Collectors.toList()));
			log.info("Before sorting: {}", mapList.stream()
					.map(m -> String.valueOf(m.get("dateAndTimeSorting")))
					.collect(Collectors.toList()));

			mapList.sort((map1, map2) -> {
				Long t1 = getTimestamp(map1.get("dateAndTimeSorting"));
				Long t2 = getTimestamp(map2.get("dateAndTimeSorting"));
				return t2.compareTo(t1);
			});

			// Log after sorting
			log.info("After sorting: {}", mapList.stream()
					.map(m -> String.valueOf(m.get("dateAndTimeSorting")))
					.collect(Collectors.toList()));

			// Limit the list
			List<Map<String, Object>> resultList = mapList;
			if (limits != null && !limits.isEmpty()) {
				try {
					int limitValue = Integer.parseInt(limits);
					if (mapList.size() > limitValue) {
						resultList = new ArrayList<>(mapList.subList(0, limitValue));
					}
				} catch (Exception e) {
					log.error("Error applying limits", e);
				}
			}

			// Remove the helper key
			resultList.forEach(m -> m.remove("dateAndTimeSorting"));

			// Final Verification Log
			log.info("Final list verification - contains 'dateAndTimeSorting'? {}",
					resultList.stream().anyMatch(m -> m.containsKey("dateAndTimeSorting")));
			// Return the resultList here!
			return resultList;
		}
		log.info("Returning without limit list");
		mapList.forEach(m -> m.remove("dateAndTimeSorting"));
		return mapList;

	}
	@SuppressWarnings({"java:S3776"})
	public static List<Map<String, Object>> filterJSON(JsonObject jsonData, Map<String, Object> map, String limits) {
		List<Map<String, Object>> mapList = new ArrayList<>();
		JsonArray itemsArray = jsonData.getAsJsonArray("items");
		try {
			for (JsonElement element : itemsArray) {
				JsonObject item = element.getAsJsonObject();

				// Apply filters
				if (Boolean.TRUE.equals(filterMap(item, map))) {
					// Construct map for the filtered item
					Map<String, Object> mapData = new LinkedHashMap<>(item.entrySet().size());
					for (Map.Entry<String, JsonElement> entry : item.entrySet()) {

						if (entry.getKey().equalsIgnoreCase("dateAndTime")) {
							if (!entry.getValue().isJsonNull()) {
								String rawDate = entry.getValue().getAsString();
								//Store the original ISO string in a temporary key for precise sorting
								mapData.put("dateAndTimeSorting", rawDate);
								mapData.put(entry.getKey(), getDateStringByTimeZone("MMM dd, yyyy", rawDate));
							}
						} else if (entry.getKey().equalsIgnoreCase("tags")) {
							mapData.put(entry.getKey(), addResponseArray(entry.getValue()));
						} else if (entry.getKey().equalsIgnoreCase("cardImage")) {
							mapData.put(entry.getKey(), convertIntoArray(entry.getValue()));
						} else if (entry.getKey().equalsIgnoreCase("redirection")
								|| entry.getKey().equalsIgnoreCase("desktopImage")
								|| entry.getKey().equalsIgnoreCase("tabViewImage")
								|| entry.getKey().equalsIgnoreCase("mobileViewImage")
								|| entry.getKey().equalsIgnoreCase("main")) {
							if (!entry.getValue().isJsonNull()) {
								String redirection = JsonUtility.getIfJsonPrimitive
										.apply(entry.getValue().getAsJsonObject().get(Literals.PATH)).getAsString();
								mapData.put(entry.getKey(), redirection);
							}
						} else if (entry.getKey().equalsIgnoreCase("description")) {
							if (!entry.getValue().isJsonNull()) {
								String description = JsonUtility.getIfJsonPrimitive
										.apply(entry.getValue().getAsJsonObject().get("html")).getAsString();
								mapData.put(entry.getKey(), description);
							}
						} else {
							if (!entry.getValue().isJsonNull()) {
								mapData.put(entry.getKey(), entry.getValue());
							} else {
								mapData.put(entry.getKey(), "");
							}
						}

					}
					mapList.add(mapData);
				}
			}
		} catch (RuntimeException e) {
			log.error("Exception", e);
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
			for (String s : category) {
				if (value.equalsIgnoreCase("type")) {
					String[] parts = s.split("/");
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
	@SuppressWarnings({"java:S3776","java:S2864"})
	public static Boolean filterMap(JsonObject item, Map<String, Object> objectMap) {
		boolean value = false;
		if (!objectMap.isEmpty()) {
			for (String key : objectMap.keySet())
				if (item.has(key)) {
					if (item.get(key).isJsonNull()) {
						item.add(key, new JsonArray());
					}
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
		JsonArray responseArray = new JsonArray();
		if(!jsonElement.isJsonNull()) {
			JsonArray jsonArray = jsonElement.getAsJsonArray();
			for (int i = 0; i < jsonArray.size(); i++) {
				String[] parts = jsonArray.get(i).getAsString().split("/");
				String lastValue = parts[parts.length - 1];
				responseArray.add(convertToTitleCase(lastValue));
			}
		}
		return responseArray;
	}

	public static JsonArray convertIntoArray(JsonElement jsonElement) {
		JsonArray jsonArray = jsonElement.getAsJsonArray();
		JsonArray response = new JsonArray();
		if(!jsonElement.isJsonNull()) {
			// Iterate over the input jsonArray
			jsonArray.forEach(element -> {
				if (element.isJsonObject()) {
					JsonObject obj = element.getAsJsonObject();
					if (obj.has(Literals.PATH)) {
						response.add(obj.get(Literals.PATH).getAsString());
					}
				}
			});
		}

		return response;
	}
	@SuppressWarnings("java:S2221")
	private Long getTimestamp(Object dateObj) {
		if (dateObj == null) return 0L;

		String dateStr = String.valueOf(dateObj);
		try {
			// Direct parse of "2025-08-06T15:09:00.000+05:30"
			return OffsetDateTime.parse(dateStr).toInstant().toEpochMilli();
		} catch (Exception e) {
			log.error("Invalid ISO date format in sorting key: {}", dateStr);
			return 0L;
		}
	}
}
