package com.hdfcbank.pws.core.models.impl;

import java.util.List;
import java.util.Map;
import java.util.Objects;

import javax.inject.Inject;

import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.models.GetFaqCFModel;
import com.hdfcbank.pws.core.services.GetFaqCFService;
import com.hdfcbank.pws.core.services.LanguageModelService;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
		GetFaqCFModel.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class GetFaqCFModelImpl implements GetFaqCFModel {

	@SuppressWarnings("java:S6813")
	@Inject
	private String forAccordion;

	@Self
	private SlingHttpServletRequest request;
	@ValueMapValue
	String dataReferenceForPDFrow;

	@SuppressWarnings("java:S6813")
	@Inject
	boolean enableSchema;

	@ValueMapValue
	String accordionType;
	@OSGiService
	LanguageModelService languageModelService;
	@Self
	Resource compResource;

	@OSGiService
	private GetFaqCFService getFaqCFService;

	@Override
	public List<Map<String, String>> getFaqList() {
		return getFaqCFService.getFaqCfData(forAccordion);
	}

	@Override
	public String getSchema() {
		List<Map<String, String>> faqData = getFaqCFService.getFaqCfData(forAccordion);
		StringBuilder schemaString = new StringBuilder();
		JsonObject jsonObject = new JsonObject();
		JsonArray mainEntityArray = new JsonArray();
		jsonObject.addProperty("@context", "https://schema.org");
		jsonObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "FAQPage");
		for (Map<String, String> faqDatum : faqData) {
			JsonObject questionObject = new JsonObject();

			if (faqDatum.containsKey("question")) {
				questionObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "Question");
				String accordionTitle = removeHtmlTags(faqDatum.get("question"));
				questionObject.addProperty("name", accordionTitle);
			}
			JsonObject answerObject = new JsonObject();
			if (faqDatum.containsKey("answer")) {
				answerObject.addProperty(Literals.OffersTabOrTeaserService.AT_SIGN_TYPE, "Answer");
				String accordionItem = removeHtmlTags(faqDatum.get("answer"));
				answerObject.addProperty("text", accordionItem);

			}
			questionObject.add("acceptedAnswer", answerObject);
			mainEntityArray.add(questionObject);
		}
		jsonObject.add("mainEntity", mainEntityArray);
		schemaString.append("<script type=\"application/ld+json\">");
		schemaString.append(jsonObject);
		schemaString.append("</script>");
		return schemaString.toString();

	}

	public String removeHtmlTags(String htmlText) {
		htmlText = htmlText.replaceAll("<p>|</p>", "");
		htmlText = htmlText.replaceAll("<br ?/?>", "");
		htmlText = htmlText.replaceAll("<[^>]*>", "");
		htmlText = htmlText.replace("\\r\\n", "");
		htmlText = htmlText.replace("\\n", "");
		return htmlText;
	}

	@SuppressWarnings("java:S1125")
	public boolean isEnableSchema() {
		return Objects.isNull(enableSchema) ? false : enableSchema;
	}
}
