package com.hdfcbank.pws.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.FragmentData;
import com.hdfcbank.pws.core.services.CalculatorService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import javax.jcr.Session;
import java.util.*;


@Component(service = CalculatorService.class, immediate = true)
public class CalculatorServiceImpl implements CalculatorService {
    @Reference
    ResourceHelper resourceHelper;
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Override
    public Map<String, List<String>> storeCSVDataContentFragment(String rootPath){

        Map<String, Object> fragmentData = new LinkedHashMap<>();
        ResourceResolver resourceResolver = this.resourceHelper.getResourceResolver();
        Session session = resourceResolver.adaptTo(Session.class);
        Map<String, List<String>> fragmentGet = new LinkedHashMap<>();
        if(!rootPath.isEmpty()) {
            try {
                Resource fragmentReferenceResource = resourceResolver.getResource(rootPath);
                if (Objects.nonNull(fragmentReferenceResource)) {
                    ContentFragment contentFragment = fragmentReferenceResource.adaptTo(ContentFragment.class);
                    if (Objects.nonNull(contentFragment)) {
                        Iterator<ContentElement> elements = contentFragment.getElements();
                        while (elements.hasNext()) {
                            ContentElement next = elements.next();
                            FragmentData value = next.getValue();
                            if (Objects.nonNull(value.getValue())) {
                                fragmentData.put(next.getName(), value.getValue());
                            }

                        }
                    }
                }
                for (String key : fragmentData.keySet()) {
                    List<String> list = new LinkedList<>();
                    if (fragmentData.get(key) instanceof String[]) {
                        String[] data = (String[]) fragmentData.get(key);
                        list.addAll(Arrays.asList(data));
                        fragmentGet.put(key, list);
                    }
                }
            }catch (RuntimeException e){
                log.error("Exception :{}",e.getMessage());
            }finally {
                if (resourceResolver != null && resourceResolver.isLive()) {
                    resourceResolver.close();
                }
                if (session != null && session.isLive()) {
                    session.logout();
                }
            }
        }
        return fragmentGet;
    }

}

