package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;

import com.adobe.aemds.guide.utils.JcrResourceConstants;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.services.CountriesDataApiService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;

@Component(service = CountriesDataApiService.class, immediate = true)
public class CountriesDataApiServiceImpl implements CountriesDataApiService {

	private Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	ResourceHelper resourceHelper;

	@Override
	public JsonObject getCountriesData(String searchPath) throws LoginException, RepositoryException {

		log.debug("CountriesDataApiServiceImpl - getCountriesData method starts:");
		JsonObject resultObject = new JsonObject();
		ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
		Resource rootResource = resourceResolver.getResource(searchPath);
		log.debug("CountriesDataApiServiceImpl - getCountriesData method searchPath: {}", searchPath);
		Iterable<Resource> childrenIterable = rootResource.getChildren();
		JsonObject stateObject = new JsonObject();
		for (Resource resource : childrenIterable) {
			Node childNode = resource.adaptTo(Node.class);
			if (childNode.getPrimaryNodeType().toString().equals(JcrResourceConstants.NT_SLING_FOLDER)
					|| childNode.getPrimaryNodeType().toString().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
					|| childNode.getPrimaryNodeType().toString().equals(JcrConstants.NT_FOLDER)) {
				NodeIterator cityNodes = childNode.getNodes();
				JsonObject cityObject = new JsonObject();
				while (cityNodes.hasNext()) {
					Node cityNode = cityNodes.nextNode();
					JsonArray sortedVarientArray = new JsonArray();
					JsonArray varientArray = new JsonArray();
					if (cityNode.getPrimaryNodeType().toString().equals(DamConstants.NT_DAM_ASSET)) {
						Node varientNode = cityNode.getNode("jcr:content/data");
						NodeIterator varientNodeIterator = varientNode.getNodes();
						while (varientNodeIterator.hasNext()) {
							String varientName = varientNodeIterator.nextNode().getName().toUpperCase();
							if (!varientName.equals("master")) {
								JsonObject varientObject = new JsonObject();
								varientObject.addProperty("city", varientName);
								varientArray.add(varientObject);
							}
						}
						// sorting for city name
						List<JsonObject> jsonValues = new ArrayList<>();
						for (int i = 0; i < varientArray.size(); i++) {
							jsonValues.add(varientArray.get(i).getAsJsonObject());
						}
						Collections.sort(jsonValues, new Comparator<JsonObject>() {
							private static final String KEY_NAME = "city";

							@Override
							public int compare(JsonObject a, JsonObject b) {
								String valA = "";
								String valB = "";

								valA = a.get(KEY_NAME).toString();
								valB = b.get(KEY_NAME).toString();
								return valA.compareTo(valB);
							}
						});
						jsonValues.forEach(sortedVarientArray::add);
						cityObject.add(cityNode.getName().toUpperCase(), sortedVarientArray);
					}
				}
				JsonObject stateJsonObj;
				Map<String, Object> stateMap = new TreeMap<>();
				cityObject.entrySet().forEach(entry -> stateMap.put(entry.getKey(), entry.getValue()));

				Gson gson = new Gson();
				String json = gson.toJson(stateMap);
				stateJsonObj = new JsonParser().parse(json).getAsJsonObject();
				stateObject.add(childNode.getName().toUpperCase(), stateJsonObj);
			}
		}

		JsonObject countryJsonObj;
		Map<String, Object> stateMap = new TreeMap<>();
		stateObject.entrySet().forEach(entry -> stateMap.put(entry.getKey(), entry.getValue()));

		Gson gson = new Gson();
		String json = gson.toJson(stateMap);
		countryJsonObj = new JsonParser().parse(json).getAsJsonObject();

		resultObject.add("responseJson", countryJsonObj);
		log.debug("CountriesDataApiServiceImpl - getCountriesData method ends:");
		return resultObject;
	}
}
