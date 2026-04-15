package com.hdfcbank.pws.core.services.impl;

import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.jcr.*;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.DamConstants;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.services.GetFaqCFService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = GetFaqCFService.class, immediate = true)
public class GetFaqCFServiceImpl implements GetFaqCFService {

	private final Logger log = LoggerFactory.getLogger(this.getClass());

	@Reference
	ResourceHelper resourceHelper;

	@SuppressWarnings("java:S3776")
	@Override
	public List<Map<String, String>> getFaqCfData(String faqUrl) {

		List<Map<String, String>> mapList = new ArrayList<>();
		ResourceResolver resourceResolver = null;
		try {
			resourceResolver = resourceHelper.getResourceResolver();
			Resource resource = resourceResolver.getResource(faqUrl);
			Node node = resource.adaptTo(Node.class);
			NodeIterator nodeIterator = node.getNodes();
			while (nodeIterator.hasNext()) {
				Node childNode = nodeIterator.nextNode();
				Property property=childNode.getProperty(JcrConstants.JCR_PRIMARYTYPE);
				Value value =property.getValue();
				String primaryType = value.getString();
				if (DamConstants.NT_DAM_ASSET .equals(primaryType)) {
					String path=childNode.getPath();
					Resource resourceResolverResource=resourceResolver.getResource(path+ "/jcr:content/data/master");
					Node nodeData = resourceResolverResource.adaptTo(Node.class);
					if (nodeData.hasProperty("accordion_title") && nodeData.hasProperty("accordion_item")) {
						String question = nodeData.getProperty("accordion_title").getValue().getString();
						String answer = nodeData.getProperty("accordion_item").getValue().getString();
						String date = "";
						if (nodeData.hasProperty("dateTime")) {
							date = nodeData.getProperty("dateTime").getString();
						}
						Map<String, String> faqDataMap = new HashMap<>();

						faqDataMap.put("question", question);
						faqDataMap.put("answer", answer);
						faqDataMap.put("date", date);
						mapList.add(faqDataMap);
					}
				}
			}
		} catch (RepositoryException e) {
			log.error("fetch Faq Exception: {}", e.getMessage());
		} finally {
			if (resourceResolver != null) {
				resourceResolver.close();
			}
		}
		DateTimeFormatter formatter = DateTimeFormatter.ISO_OFFSET_DATE_TIME;
		Collections.sort(mapList, new Comparator<Map<String, String>>() {
			@Override
			public int compare(Map<String, String> o1, Map<String, String> o2) {
				String dateStr1 = o1.get("date");
				String dateStr2 = o2.get("date");

				OffsetDateTime date1 = parseDate(dateStr1, formatter);
				OffsetDateTime date2 = parseDate(dateStr2, formatter);

				return compareDates(date1, date2);
			}

			// Parsing the date string into OffsetDateTime
			private OffsetDateTime parseDate(String dateStr, DateTimeFormatter formatter) {
				if (dateStr == null || dateStr.trim().isEmpty()) {
					return null; // Treat empty or null dates as lowest
				}
				try {
					return OffsetDateTime.parse(dateStr, formatter);
				} catch (RuntimeException e) {
					return  null;
				}
			}

			// Compare two OffsetDateTime objects
			private int compareDates(OffsetDateTime date1, OffsetDateTime date2) {
				if (date1 == null && date2 == null) {
					return 0; // Both are null
				}
				if (date1 == null) {
					return 1; // Treat nulls as greater
				}
				if (date2 == null) {
					return -1; // Treat nulls as greater
				}
				// Sort in descending order (latest first)
				return date2.compareTo(date1);
			}
		});

		return mapList;
	}
}
