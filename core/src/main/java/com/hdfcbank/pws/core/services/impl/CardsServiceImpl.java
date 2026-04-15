package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.DataType;
import com.adobe.cq.dam.cfm.FragmentData;
import com.day.cq.dam.api.DamConstants;
import com.day.crx.JcrConstants;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.CardsService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import java.util.*;
import java.util.concurrent.TimeUnit;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToTitleCase;
import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = CardsService.class, immediate = true)
public class CardsServiceImpl implements CardsService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;
    List<String> primaryCardCategoryList = new LinkedList<>();
    List<String> secondaryCardCategoryList = new LinkedList<>();
    List<String> benefitList=new LinkedList<>();
    @Override
    public JsonObject getCardsCFData(String cfRootPath) {
        long apiStartTime = System.currentTimeMillis();
        JsonObject cfObject = new JsonObject();
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
                return cfObject;
            }
            List<String> fetch = fetchAssetList(executeQuery(getCardsResponse(cfRootPath), session));
            JsonArray responseArray = new JsonArray();
            for (String s : fetch) {
                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    cfObject.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                } else {

                    JsonObject responseObject = getFragmentData(resource, new JsonObject());
                    responseArray.add(responseObject);

                }
            }
            cfObject.add("response", responseArray);
            long apiEndTime = System.currentTimeMillis();
            long apiTimeDiff = apiEndTime - apiStartTime;
            long apiMinTime = TimeUnit.MILLISECONDS.toMinutes(apiTimeDiff)
                    - TimeUnit.HOURS.toMinutes(TimeUnit.MILLISECONDS.toHours(apiTimeDiff));
            long apiSecTime = TimeUnit.MILLISECONDS.toSeconds(apiTimeDiff)
                    - TimeUnit.MINUTES.toSeconds(TimeUnit.MILLISECONDS.toMinutes(apiTimeDiff));
            long apiMillisecTime = TimeUnit.MILLISECONDS.toMillis(apiTimeDiff)
                    - TimeUnit.SECONDS.toMillis(TimeUnit.MILLISECONDS.toSeconds(apiTimeDiff));
            log.error("EXTERNAL HeaderMenu root folder Time Taken - {} Minutes {} Seconds {} Milliseconds", apiMinTime,
                    apiSecTime, apiMillisecTime);
            log.error("EXTERNAL HeaderMenu root folder Time Taken - {} Minutes {} Seconds {} Milliseconds", apiMinTime,
                    apiSecTime, apiMillisecTime);
            return cfObject;
        } catch (IllegalArgumentException | ClassCastException|RepositoryException e) {
            log.error("getCardsCFData Invalid argument or cast exception: {}", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return new JsonObject();
    }
    @SuppressWarnings({"java:S3776"})
    @Override
    public JsonObject getCardsCFListingData(String cfRootPath) {
        JsonObject cfObject = new JsonObject();
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
                return cfObject;
            }
            List<String> fetch = new ArrayList<>();
            Resource resourcePath = resourceResolver.getResource(cfRootPath);
            if (Objects.nonNull(resourcePath)) {
                ContentFragment contentFragment = resourcePath.adaptTo(ContentFragment.class);
                if (Objects.nonNull(contentFragment)) {
                    Iterator<ContentElement> elements = contentFragment.getElements();
                    while (elements.hasNext()) {
                        ContentElement next = elements.next();
                        FragmentData elementValue = next.getValue();
                        String[] value = (String[]) elementValue.getValue();
                        if (Objects.nonNull(value)) {
                            fetch.addAll(Arrays.asList(value));
                        }
                    }
                }
            }
            JsonArray responseArray = new JsonArray();
            for (String s : fetch) {
                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    cfObject.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                } else {

                    JsonObject responseObject = getFragmentData(resource, new JsonObject());
                    if(responseObject.has("secondaryButtonLink") && !responseObject.get("secondaryButtonLink").getAsString().isEmpty() ){
                        String shortenUrl = responseObject.get("secondaryButtonLink").getAsString().replace("/content/hdfcbankpws/in/en/personal-banking","");
                        responseObject.addProperty("secondaryButtonLink",shortenUrl);
                    }
                    responseArray.add(responseObject);

                }
            }
            cfObject.add("response", responseArray);
            return cfObject;
        } catch (IllegalArgumentException | ClassCastException | RepositoryException e) {
            log.error("getCardsCFListingData Exception: {}", e.getMessage());
            cfObject.addProperty(Literals.EXCEPTION_CONSTANT, e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return new JsonObject();
    }

    @Override
    public Map<String, List<Map<String, Object>>> getCardsCFDataForModel(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            JsonObject cfObject = new JsonObject();
            Map<String, List<Map<String, Object>>> getCfResponse = new LinkedHashMap<>();
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
            } else {
                List<String> fetch = fetchAssetList(executeQuery(getCardsResponse(cfRootPath), session));
                getCfResponse = getDataFromContentFregment(fetch);
            }
            if (session != null) {
                session.logout();
            }
            return getCfResponse;
        } catch (RuntimeException e) {
            log.error("getCardsCFDataForModel RuntimeException: {}", e.getMessage());
            return Collections.emptyMap();
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
       
    }
    @SuppressWarnings("java:S3776")
    @Override
    public Map<String, List<Map<String, Object>>> getCardsCFListingForModel(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            JsonObject cfObject = new JsonObject();
            Map<String, List<Map<String, Object>>> getCfResponse = new LinkedHashMap<>();
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
            } else {
                List<String> fetch = new ArrayList<>();
                Resource resource = resourceResolver.getResource(cfRootPath);
                if (Objects.nonNull(resource)) {
                    ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData elementValue = next.getValue();
                            String[] value = (String[]) elementValue.getValue();
                            if (Objects.nonNull(value)) {
                                fetch.addAll(Arrays.asList(value));
                            }
                        }
                    }
                }
                getCfResponse = getDataFromContentFregmentResponse(fetch);
            }
            if (session != null) {
                session.logout();
            }
            return getCfResponse;
        } catch (ClassCastException e) {
            log.error("getCardsCFListingForModel ClassCastException: {}", e.getMessage());
            return Collections.emptyMap();
        } catch (RuntimeException e) {
            log.error("getCardsCFListingForModel RuntimeException: {}", e.getMessage());
            return Collections.emptyMap();
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
    }

    @Override
    public List<String> getPrimaryCardCategoryList() {
        return primaryCardCategoryList;
    }

    @Override
    public List<String> getSecondaryCardCategoryList() {
        return secondaryCardCategoryList;
    }

    @Override
    public List<String> getBenefitList() {
        return benefitList;
    }

    public JsonObject getFragmentData(Resource resource, JsonObject cfObject) throws RepositoryException {
        String resourceType = resource.getResourceType();
        if (resourceType.equals(DamConstants.NT_DAM_ASSET)) {
            ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
            return getContentFragmentData(resource, contentFragment);
        } else if (resource.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
                || resource.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
                || resource.getResourceType().equals(JcrConstants.NT_FOLDER)) {
            for (Resource child : resource.getChildren()) {
                if (child.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
                    ContentFragment contentFragment = child.adaptTo(ContentFragment.class);
                    cfObject.add(child.getName(), getContentFragmentData(child, contentFragment));
                } else if ((child.getResourceType().equals(JcrResourceConstants.NT_SLING_FOLDER)
                        || child.getResourceType().equals(JcrResourceConstants.NT_SLING_ORDERED_FOLDER)
                        || child.getResourceType().equals(JcrConstants.NT_FOLDER))) {
                    cfObject.add(child.getName(), getFragmentData(child, new JsonObject()));
                }
            }
            return cfObject;
        } else {
            JsonObject responseObj = new JsonObject();
            responseObj.addProperty(HdfcPwsConstants.MESSAGE,
                    "The provided path doesn't contain the content fragment please check");
            return responseObj;
        }
    }
    @SuppressWarnings({"java:S7158","java:S3776"})
    public JsonObject getContentFragmentData(Resource resource, ContentFragment contentFragment)
            throws RepositoryException {
        Iterator<ContentElement> elements = contentFragment.getElements();
        JsonObject contentDataObject = new JsonObject();

        while (elements.hasNext()) {
            ContentElement contentElement = elements.next();
            FragmentData fragmentData = contentElement.getValue();
            if (!contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
                addIDinObject(contentDataObject, contentElement);
                responsArray(contentDataObject, fragmentData, contentElement);
            } else {
                if (contentElement.getContent().length() > 0) {
                    FragmentData contentElementValue = contentElement.getValue();
                    DataType elementValueDataType = contentElementValue.getDataType();
                    if (elementValueDataType.isMultiValue()) {
                        FragmentData elementValue = contentElement.getValue();
                        String[] value = (String[]) elementValue.getValue();
                        for (String s : value) {
                            ResourceResolver resourceResolver = resource.getResourceResolver();
                            Resource referenceResource = resourceResolver.getResource(s);
                            if (Objects.nonNull(referenceResource)) {
                                contentDataObject.add(Literals.SlingModelService.COMPARE_DATA,
                                        getContentFragmentVariation(referenceResource));
                            }
                        }
                    } else {
                        Resource referenceResource = resource.getResourceResolver()
                                .getResource(contentElement.getContent());
                        if (Objects.nonNull(referenceResource)) {
                            contentDataObject.add(Literals.SlingModelService.COMPARE_DATA,
                                    getContentFragmentVariation(referenceResource));
                        }
                    }
                }
            }
        }
        if (contentDataObject.has("compareData")) {
            contentDataObject.addProperty(Literals.DISABLE_COMPARE, "false");
        } else {
            contentDataObject.addProperty(Literals.DISABLE_COMPARE, "true");
        }
        return contentDataObject;
    }
    @SuppressWarnings("java:S3776")
    public JsonArray getContentFragmentVariation(Resource resource) throws RepositoryException {
        ResourceResolver resourceResolver = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            JsonArray responseArray = new JsonArray();
            Node node = resource.adaptTo(Node.class);
            if (Objects.nonNull(resourceResolver)) {
                String nodePath = node.getPath();
                Resource resolverData = resourceResolver
                        .getResource(nodePath + Literals.SlingModelService.JCR_CONTENT_DATA);
                Node nodeData = resolverData.adaptTo(Node.class);
                NodeIterator variationIterator = nodeData.getNodes();
                while (variationIterator.hasNext()) {
                    JsonObject responseObject = new JsonObject();
                    Node variationNode = variationIterator.nextNode();
                    // Get properties (fields) of the variation
                    PropertyIterator propertyIterator = variationNode.getProperties();
                    while (propertyIterator.hasNext()) {
                        Property property = propertyIterator.nextProperty();
                        String propertyName = property.getName();
                        if (!propertyName.startsWith("jcr:") && !propertyName.equals(JcrConstants.JCR_PRIMARYTYPE)
                                && !propertyName.contains("@")) {
                            String value = property.getValue().getString();
                            responseObject.addProperty(propertyName, value);
                        }
                    }
                    if (!responseObject.entrySet().isEmpty()) {
                        responseArray.add(responseObject);
                    }
                }
            }
            return responseArray;
        } catch (RepositoryException e) {
            log.error("Exception in getContentFragmentVariation: {}", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
        return new JsonArray();
    }
    @SuppressWarnings("java:S3776")
    public Map<String, List<Map<String, Object>>> getDataFromContentFregment(List<String> fetch) {
        Map<String, List<Map<String, Object>>> categoryMap = new LinkedHashMap<>();

        primaryCardCategoryList = new LinkedList<>();
        secondaryCardCategoryList = new LinkedList<>();
        benefitList=new LinkedList<>();

        for (String s : fetch) {
            ResourceResolver resourceResolver = null;
            try {
                resourceResolver = this.resourceHelper.getResourceResolver();
                Resource fragmentReferenceResource = resourceResolver.getResource(s);
                if (Objects.nonNull(fragmentReferenceResource)) {
                    ContentFragment contentFragment = fragmentReferenceResource.adaptTo(ContentFragment.class);
                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        Map<String, Object> fragmentData = new LinkedHashMap<>();
                        List<Map<String, Object>> fragmentDatalist = new LinkedList<>();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData value = next.getValue();
                            if (Objects.nonNull(value.getValue())) {
                                addIDinMap(fragmentData, value, next);
                                createList(value, next, fragmentData, primaryCardCategoryList,
                                        secondaryCardCategoryList,benefitList);
                            }
                        }
                        categoriesData(fragmentData, fragmentDatalist, categoryMap, Literals.ServiceImpl.OCCUPATION);
                    }
                }
            } catch (RuntimeException e) {
                log.error("RuntimeException in getDataFromContentFragment: {}", e.getMessage());
            } finally {
                if (resourceResolver != null && resourceResolver.isLive()) {
                    resourceResolver.close();
                }
            }
        }
        return categoryMap;
    }

    public static String toCamelCase(String input) {
        StringBuilder result = new StringBuilder();
        for (char c : input.toCharArray()) {

            if (c == ' ') {
                result.append("-");
            } else {
                result.append(Character.toLowerCase(c));
            }
        }
        return result.toString();
    }

    public static Map<String, List<Map<String, Object>>> categoriesData(Map<String, Object> fragmentData,
                                                                        List<Map<String, Object>> fragmentDatalist, Map<String, List<Map<String, Object>>> categoryMap,
                                                                        String value) {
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
        return categoryMap;
    }

    public static Map<String, List<Map<String, Object>>> categoriesDataList(Map<String, Object> fragmentData,
                                                                            Map<String, List<Map<String, Object>>> categoryMap, String value) {
        if (fragmentData.containsKey(value)) {
            List<String> stringList = (List<String>) fragmentData.get(value);
            for (String s : stringList) {
                if (!categoryMap.containsKey(s)) {
                    List<Map<String, Object>> linkedList = new LinkedList<>();
                    linkedList.add(fragmentData);
                    categoryMap.put(s, linkedList);
                } else {
                    List<Map<String, Object>> fragmentDataList = categoryMap.get(s);
                    fragmentDataList.add(fragmentData);
                    categoryMap.put(s, fragmentDataList);
                }
            }
        }
        return categoryMap;
    }
    @SuppressWarnings({"java:S2479"})
    public static Map<String, Object> addIDinMap(Map<String, Object> fragmentData, FragmentData value,
                                                 ContentElement next) {
        if (next.getName().equalsIgnoreCase(Literals.ServiceImpl.CARD_TITLE)) {
            fragmentData.put(Literals.ServiceImpl.ID, toCamelCase(
                    value.getValue().toString().trim().replace("​", "").replaceAll("[^a-zA-Z0-9]", "-")));
        }
        return fragmentData;
    }
    @SuppressWarnings({"java:S2479"})
    public static JsonObject addIDinObject(JsonObject contentDataObject, ContentElement contentElement) {
        if (contentElement.getName().equalsIgnoreCase(Literals.ServiceImpl.CARD_TITLE)) {
            contentDataObject.addProperty(Literals.ServiceImpl.ID, toCamelCase(contentElement.getContent()).trim()
                    .replace("​", "").replaceAll("[^a-zA-Z0-9]", "-"));
        }
        return contentDataObject;
    }
    @SuppressWarnings("java:S3776")
    public Map<String, List<Map<String, Object>>> getDataFromContentFregmentResponse(List<String> fetch) {
        Map<String, List<Map<String, Object>>> categoryMap = new LinkedHashMap<>();

        primaryCardCategoryList = new LinkedList<>();
        secondaryCardCategoryList = new LinkedList<>();
        benefitList=new LinkedList<>();
        for (String s : fetch) {
            ResourceResolver resourceResolver = null;
            try {
                resourceResolver = this.resourceHelper.getResourceResolver();
                Resource fragmentReferenceResource = resourceResolver.getResource(s);
                if (Objects.nonNull(fragmentReferenceResource)) {
                    ContentFragment contentFragment = fragmentReferenceResource.adaptTo(ContentFragment.class);
                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        Map<String, Object> fragmentData = new LinkedHashMap<>();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData value = next.getValue();
                            if (Objects.nonNull(value.getValue())) {
                                addIDinMap(fragmentData, value, next);
                                createList(value, next, fragmentData, primaryCardCategoryList,
                                        secondaryCardCategoryList,benefitList);
                            }
                        }
                        if (!fragmentData.containsKey(Literals.DISABLE_COMPARE)) {
                            fragmentData.put(Literals.DISABLE_COMPARE, "true");
                        }
                        categoriesDataList(fragmentData, categoryMap, Literals.SlingModelService.PRIMARY_CARD_CATEGORY);
                    }
                }
            } catch (IllegalArgumentException | ClassCastException e) {
                log.error("Exception in getDataFromContentFragmentResponse: {}", e.getMessage());
            } catch (RuntimeException e) {
                log.error("RuntimeException in getDataFromContentFragmentResponse: {}", e.getMessage());
            } finally {
                if (resourceResolver != null && resourceResolver.isLive()) {
                    resourceResolver.close();
                }
            }
        }
        return categoryMap;
    }
    @SuppressWarnings("java:S3776")
    public List<Map<String, Object>> getDataFromContentData(List<String> fetch) {

        primaryCardCategoryList = new LinkedList<>();
        secondaryCardCategoryList = new LinkedList<>();
        benefitList=new LinkedList<>();
        List<Map<String, Object>> mapList = new LinkedList<>();
        for (String s : fetch) {
            ResourceResolver resourceResolver = null;
            try {
                resourceResolver = this.resourceHelper.getResourceResolver();
                Resource fragmentReferenceResource = resourceResolver.getResource(s);
                if (Objects.nonNull(fragmentReferenceResource)) {
                    ContentFragment contentFragment = fragmentReferenceResource.adaptTo(ContentFragment.class);
                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        Map<String, Object> fragmentData = new LinkedHashMap<>();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData value = next.getValue();
                            if (Objects.nonNull(value.getValue())) {
                                addIDinMap(fragmentData, value, next);
                                createList(value, next, fragmentData, primaryCardCategoryList,
                                        secondaryCardCategoryList,benefitList);
                            }
                        }
                        if (!fragmentData.containsKey(Literals.DISABLE_COMPARE)) {
                            fragmentData.put(Literals.DISABLE_COMPARE, "true");
                        }
                        mapList.add(fragmentData);
                    }
                }
            } catch (RuntimeException e) {
                log.error("RuntimeException in getDataFromContentData: {}", e.getMessage());
            } finally {
                if (resourceResolver != null && resourceResolver.isLive()) {
                    resourceResolver.close();
                }
            }
        }
        return mapList;
    }

    @Override
    public Map<String, List<Map<String, Object>>> getPrimerCardsCategory(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            JsonObject cfObject = new JsonObject();
            Map<String, List<Map<String, Object>>> getCfResponse = new LinkedHashMap<>();
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
            } else {
                List<String> fetch = fetchAssetList(executeQuery(getCardsResponse(cfRootPath), session));
                getCfResponse = getDataFromContentFregmentResponse(fetch);
            }
            return getCfResponse;
        } catch (RuntimeException e) {
            log.error("RuntimeException in getPrimerCardsCategory: {}", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return Collections.emptyMap();
    }

    @Override
    public List<Map<String, Object>> getCategory(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            JsonObject cfObject = new JsonObject();
            List<Map<String, Object>> getCfResponse = new LinkedList<>();
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
            } else {
                List<String> fetch = fetchAssetList(executeQuery(getCardsResponse(cfRootPath), session));
                getCfResponse = getDataFromContentData(fetch);
            }
            return getCfResponse;
        } catch (RuntimeException e) {
            log.error("RuntimeException in getCategory: {}", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return Collections.emptyList();
    }
    @SuppressWarnings("java:S3776")
    @Override
    public List<Map<String, Object>> getCategoryListing(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            JsonObject cfObject = new JsonObject();
            List<Map<String, Object>> getCfResponse = new LinkedList<>();
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            if (Objects.isNull(cfRootPath)) {
                cfObject.addProperty(HdfcPwsConstants.MESSAGE, Literals.SlingModelService.ROOT_PATH_IS_NULL);
            } else {
                List<String> fetch = new ArrayList<>();
                Resource resource = resourceResolver.getResource(cfRootPath);
                if (Objects.nonNull(resource)) {
                    ContentFragment contentFragment = resource.adaptTo(ContentFragment.class);
                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData elementValue = next.getValue();
                            String[] value = (String[]) elementValue.getValue();
                            if (Objects.nonNull(value)) {
                                fetch.addAll(Arrays.asList(value));
                            }
                        }
                    }
                }
                getCfResponse = getDataFromContentData(fetch);
            }
            if (session != null) {
                session.logout();
            }
            return getCfResponse;
        } catch (RuntimeException e) {
            log.error(Literals.EXCEPTION_CONSTANT, e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return Collections.emptyList();
    }
    @SuppressWarnings({"java:S1192","java:S3776"})
    public static String createList(FragmentData value, ContentElement next, Map<String, Object> fragmentData,
                                    List<String> primaryCardCategoryList, List<String> secondaryCardCategoryList,List<String> benefitList) {
        if (value.getValue() instanceof String[]) {
            String[] set = (String[]) value.getValue();
            List<String> list = new LinkedList<>();
            for (String s : set) {
                String[] parts = s.split("/");
                String lastValue = parts[parts.length - 1];
                String titleCase = convertToTitleCase(lastValue.trim());
                list.add(titleCase);
                if (next.getName().equalsIgnoreCase(Literals.SlingModelService.PRIMARY_CARD_CATEGORY)
                        && !primaryCardCategoryList.contains(titleCase)) {
                    primaryCardCategoryList.add(titleCase);
                }
                if (next.getName().equalsIgnoreCase(Literals.SlingModelService.SECONDARY_CARD_CATEGORY)
                        && !secondaryCardCategoryList.contains(titleCase)) {
                    secondaryCardCategoryList.add(titleCase);
                }
                if(next.getName().equalsIgnoreCase("benefitList") && !benefitList.contains(titleCase)){
                    benefitList.add(titleCase);
                }
            }
            fragmentData.put(checkStringValueIsNull(next.getName()), list);
        } else if (next.getName().equalsIgnoreCase(Literals.ServiceImpl.FRAGMENT_REFERENCE)) {
            fragmentData.put(Literals.DISABLE_COMPARE, "false");
        } else {
            fragmentData.put(checkStringValueIsNull(next.getName()), value.getValue());
        }
        return "";
    }

    public static String responsArray(JsonObject contentDataObject, FragmentData fragmentData,
                                      ContentElement contentElement) {
        if (fragmentData.getValue() instanceof String[]) {
            String[] set = (String[]) fragmentData.getValue();
            JsonArray jsonArray = new JsonArray();
            for (String s : set) {
                String[] parts = s.split("/");
                String lastValue = parts[parts.length - 1];
                jsonArray.add(convertToTitleCase(lastValue));
            }
            contentDataObject.add(contentElement.getName(), jsonArray);
        } else {
            contentDataObject.addProperty(contentElement.getName(), contentElement.getContent());
        }
        return "";
    }
}
