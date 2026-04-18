package com.hdfcbank.pws.core.services.impl;

import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.MoxVedaConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.services.HttpService;
import com.hdfcbank.pws.core.services.MoxVedaAPIService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;


@Component(service = MoxVedaAPIService.class, immediate = true)
public class MoxVedaAPIServiceImpl implements MoxVedaAPIService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    MoxVedaConfig moxVedaConfig;
    @Reference
    HttpService httpService;
    @Reference
    ResourceHelper resourceHelper;

    @Override
    public JsonObject callLanguageAPI(String path,String count) {
        JsonObject response=new JsonObject();
        if(!this.checkValue(path)){
            return response;
        }
        String url;
        if(moxVedaConfig.isEnabledCompletePath()){
            url=moxVedaConfig.getDomainURL()+ path + HdfcPwsConstants.HTML_EXTENSION;
        }else {
            if(path.equalsIgnoreCase(moxVedaConfig.getHomePagePath())){
                url=moxVedaConfig.getDomainURL();
            }else {
                url = path.replace(moxVedaConfig.getSiteRootPath(),moxVedaConfig.getDomainURL())+HdfcPwsConstants.HTML_EXTENSION;
            }
        }
        JsonObject requestObject=new JsonObject();
        requestObject.addProperty(HdfcPwsConstants.URL, url);
        requestObject.add(HdfcPwsConstants.LANGUAGES, moxVedaConfig.getLanguages());
        log.debug("Process9 API Request : {}",requestObject);
        Map<String,String> hedersMap=new HashMap<>();
        if(Objects.nonNull(moxVedaConfig.getAuthHeaderKey()) && Objects.nonNull(moxVedaConfig.getAuthHeaderValue())){
            hedersMap.put(moxVedaConfig.getAuthHeaderKey(), moxVedaConfig.getAuthHeaderValue());
        }
        if(Objects.nonNull(httpService)) {
            response = httpService.executeHTTPCall(moxVedaConfig.getAPIMethod(), requestObject.toString(), moxVedaConfig.getAPIURL(), hedersMap);
        }
        log.debug("Process9 API Response : {}",response);
        if(!response.get("statusCode").getAsString().equals("200")||response.get("response").getAsString().contains("errormessage")){
            storeData(path,Integer.parseInt(count));
        }
        return response;
    }
    void storeData(String rootPath,int a) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            int value =Integer.parseInt(moxVedaConfig.getCount());
            resourceResolver = resourceHelper.getResourceResolver();
            Resource cfParentResource = resourceResolver.resolve(moxVedaConfig.getAPIPath());
            session = resourceResolver.adaptTo(Session.class);
            Node node = cfParentResource.adaptTo(Node.class);
            String input =rootPath;
            if(a>1){
                value=a-1;
            }
            if (input.startsWith("/")) {
                input = input.substring(1);
            }
            String data = input.replace("/", "-");
            if(!node.hasNode(data)&&a!=1) {

                Node addNode=node.addNode(data);
                addNode.setProperty("url",rootPath);
                addNode.setProperty("count",value);
                session.save();
            }
        }catch (RuntimeException| RepositoryException e){
            log.error("Exception:- {} ",e.getMessage());
        }finally {
            if (session != null && session.isLive()) {
                session.logout();
            }
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
    }
    boolean checkValue(String rootPath) {
        ResourceResolver resourceResolver = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            Resource pageResource = resourceResolver.resolve(rootPath + "/jcr:content");
            ValueMap valueMap = pageResource.getValueMap();
            if (valueMap.containsKey("enableTranslation")) {
                return Boolean.parseBoolean(valueMap.get("enableTranslation").toString());
            }
        } catch (RuntimeException e) {
            log.error("Exception:- {} ", e.getMessage());
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
        return false;
    }
}
