
package com.hdfcbank.pws.core.models.impl;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.models.AccordionModal;
import com.hdfcbank.pws.core.services.LanguageModelService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import java.util.*;

@Model(adaptables = Resource.class, adapters = AccordionModal.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AccordionModalImpl implements AccordionModal {
    @ValueMapValue
    String dataReferenceForAccordion;

    @ValueMapValue
    String accordionType;
    @OSGiService
    LanguageModelService languageModelService;
    @Self
    Resource compResource;
    @OSGiService
    ResourceHelper resourceHelper;

    @Override
    public Map<String, Object> getContentFragmentData() {
        return languageModelService.getLanguageCFData(dataReferenceForAccordion, "");
    }

    @Override
    public String getSchema() {
        Map<String, Object> faqData = languageModelService.getLanguageCFData(dataReferenceForAccordion, "");
        Object innerData = faqData.get("innerData");
        StringBuilder schemaString = new StringBuilder();
        if(compResource.getValueMap().get("enableFaqSchema",String.class).equalsIgnoreCase("true")) {
            JsonObject jsonObject = new JsonObject();
            jsonObject.addProperty("@context", "https://schema.org");
            jsonObject.addProperty("@type", "FAQPage");

            JsonArray mainEntityArray = new JsonArray();
            if (innerData instanceof List<?>) {
                List<?> dataList = (List<?>) innerData;
                for (Object item : dataList) {
                    if (item instanceof Map<?, ?>) {
                        Map<?, ?> itemMap = (Map<?, ?>) item;
                        JsonObject questionObject = new JsonObject();
                        questionObject.addProperty("@type", "Question");
                        String accordionTitle = removeHtmlTags((String) itemMap.get("accordion_title"));
                        questionObject.addProperty("name", accordionTitle);

                        JsonObject answerObject = new JsonObject();
                        if (accordionType.equalsIgnoreCase("detailAccordion")) {
                            int i = 1;
                            Object innerDataObj = itemMap.get("innerData");
                            List<?> data = (List<?>) innerDataObj;
                            StringBuilder stringBuilder = new StringBuilder();
                            for (Object itemData : data) {
                                Map<?, ?> itemValue = (Map<?, ?>) itemData;
                                String cardTitle = removeHtmlTags((String) itemValue.get("cardTitle"));
                                String cardDesc = removeHtmlTags((String) itemValue.get("cardDesc"));
                                stringBuilder.append(System.lineSeparator());
                                stringBuilder.append(i + cardTitle);
                                stringBuilder.append(System.lineSeparator());
                                stringBuilder.append(cardDesc);
                                i++;
                            }
                            answerObject.addProperty("@type", "Answer");
                            String accordionItem = removeHtmlTags((String) itemMap.get("accordion_item") + stringBuilder);
                            answerObject.addProperty("text", accordionItem);
                        } else {
                            answerObject.addProperty("@type", "Answer");
                            String accordionItem = removeHtmlTags((String) itemMap.get("accordion_item"));
                            answerObject.addProperty("text", accordionItem);
                        }

                        questionObject.add("acceptedAnswer", answerObject);
                        mainEntityArray.add(questionObject);


                    }
                }
            }

            jsonObject.add("mainEntity", mainEntityArray);
            Gson gson = new GsonBuilder().disableHtmlEscaping().setPrettyPrinting().create();
            String formattedJsonString = gson.toJson(jsonObject);
            schemaString.append("<script type=\"application/ld+json\">");
            schemaString.append(formattedJsonString);
            schemaString.append("</script>");
        }
        return schemaString.toString();

    }

    public String removeHtmlTags(String htmlText) {
        htmlText = htmlText.replaceAll("<p>|</p>", "");
        htmlText = htmlText.replaceAll("<br ?/?>", "");
        htmlText = htmlText.replaceAll("<[^>]*>", "");
        htmlText = htmlText.replaceAll("\\r\\n", "");
        htmlText = htmlText.replaceAll("\\n", "");
        return htmlText;
    }
}