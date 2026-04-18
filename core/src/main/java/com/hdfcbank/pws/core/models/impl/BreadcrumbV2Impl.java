package com.hdfcbank.pws.core.models.impl;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import com.hdfcbank.pws.core.models.BreadcrumbV2;

@Model(adaptables = Resource.class, adapters = {
    BreadcrumbV2.class }, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class BreadcrumbV2Impl implements BreadcrumbV2 {

  @Self
  private Resource component;

  @Override
  public List<Map<String, String>> getBreadCrumbV2Link() {
    List<Map<String, String>> spanClassMap = new ArrayList<>();
    Resource items = component.getChild("breadcrumbV2ExternalLinksField");
    if (items != null)
    {
      for (Resource obj : items.getChildren())
      {
        Map<String, String> mapObj = new HashMap<>();
        mapObj.put("breadcrumbV2Link", obj.getValueMap().get("breadcrumbV2Link", String.class));
        mapObj.put("breadcrumbV2Level", obj.getValueMap().get("breadcrumbV2Level", String.class));
        spanClassMap.add(mapObj);
      }
      return spanClassMap;
    }
    return spanClassMap;
  }

}
