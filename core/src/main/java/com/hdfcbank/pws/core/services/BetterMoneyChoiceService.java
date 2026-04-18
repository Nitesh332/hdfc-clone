package com.hdfcbank.pws.core.services;
import org.apache.sling.api.resource.Resource;
import java.util.List;
import java.util.Map;

public interface BetterMoneyChoiceService {
    Map<String, List<Map<String,Object>>> getContentFragmentData(String cfRootPath) ;
    Map<String,Object>  getDataFromContentFregment(Resource resource);
    Map<String, Object> getContentFragment(String cfRootPath);
}
