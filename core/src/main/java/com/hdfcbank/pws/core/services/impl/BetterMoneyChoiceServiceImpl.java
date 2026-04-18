package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.*;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.BetterMoneyChoiceService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Session;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.*;
import static com.hdfcbank.pws.core.utils.QueryUtility.*;

@Component(service = BetterMoneyChoiceService.class, immediate = true)
public class BetterMoneyChoiceServiceImpl implements BetterMoneyChoiceService {

    public final Logger log = LoggerFactory.getLogger(this.getClass());

    @Reference
    ResourceHelper resourceHelper;


    @Override
    public Map<String, List<Map<String, Object>>> getContentFragmentData(String cfRootPath) {

        Map<String, List<Map<String, Object>>> cfMap = new LinkedHashMap<>();
        if (Objects.isNull(cfRootPath)) {
            cfMap.put(HdfcPwsConstants.MESSAGE + "rootPathisNull", null);
            return cfMap;
        }

        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        try {
            List<String> fetch = fetchAssetList(executeQuery(generateAssetQuery(cfRootPath), session));
            for (String path : fetch) {
                List<Map<String, Object>> cfList = new LinkedList<>();
                Resource resource = resourceResolver.getResource(path);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
                }
                categoriesData(getDataFromContentFregment(resource), cfList, cfMap, "category");
            }
        } catch (RuntimeException e) {
            log.error("Exception -->", e);
        } finally {
            if (resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return cfMap;
    }

    @Override
    public Map<String, Object> getContentFragment(String cfRootPath) {

        Map<String, Object> cfMap = new LinkedHashMap<>();
        if (Objects.isNull(cfRootPath)) {
            cfMap.put(HdfcPwsConstants.MESSAGE + "rootPathisNull", null);
            return cfMap;
        }
        ResourceResolver resourceResolver = null;
        Resource resource;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            resource = resourceResolver.getResource(cfRootPath);
            if (Objects.isNull(resource)) {

                cfMap.put(HdfcPwsConstants.MESSAGE, "Provided path doesn't exist in the repo.");
            } else {
                cfMap = getDataFromContentFregment(resource);
            }
        } catch (RuntimeException e) {
            log.error("Exception -->", e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
        return cfMap;
    }


    @Override
    public Map<String, Object> getDataFromContentFregment(Resource fragmentReferenceResource) {
        Map<String, Object> fragmentData = new LinkedHashMap<>();
        if (Objects.nonNull(fragmentReferenceResource)) {
            ContentFragment contentFragment = fragmentReferenceResource.adaptTo(ContentFragment.class);
            if (Objects.nonNull(contentFragment)) {
                Iterator<ContentElement> elements = contentFragment.getElements();
                while (elements.hasNext()) {
                    ContentElement contentElement = elements.next();
                    setDataInMap(fragmentData, contentElement);

                }
            }
        }
        return fragmentData;
    }

    public Map<String, Object> setDataInMap(Map<String, Object> fragmentData, ContentElement contentElement) {
        if (Objects.nonNull(contentElement.getContent())) {
            if (contentElement.getName().equalsIgnoreCase("date")) {
                fragmentData.put(checkStringValueIsNull(contentElement.getName()), getDateStringByTimeZone("dd-MMM-yy", contentElement.getContent()));
            } else if (contentElement.getName().equalsIgnoreCase("tags")) {
                String[] parts = contentElement.getContent().split("\n");
                List<String> listValue = new LinkedList<>();
                for (String part : parts) {
                    String[] s = part.split("/");
                    String lastValue = s[s.length - 1];
                    listValue.add(convertToTitleCase(lastValue));
                }
                fragmentData.put(checkStringValueIsNull(contentElement.getName()), listValue);

            } else {
                fragmentData.put(checkStringValueIsNull(contentElement.getName()), contentElement.getContent());
            }
        }
        return fragmentData;
    }
}
