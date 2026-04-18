package com.hdfcbank.pws.core.models.impl;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.ExtendedTextModel;

@Model(adaptables = Resource.class, adapters = {ExtendedTextModel.class}, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)


public class ExtendedTextImpl implements ExtendedTextModel {

    @Self
    private Resource component;

    @ValueMapValue
    public String textcolor;

    @ValueMapValue
    public String bgcolor;

    @ValueMapValue
    public String aosEffect;

    @ValueMapValue
    public String aosDuration;

    @ValueMapValue
    public String aosOffset;

    @ValueMapValue
    public String aosDelay;

    @ValueMapValue
    public String aosAnchor;

    @ValueMapValue
    public String aosAnchorPlacement;

    @ValueMapValue
    public String displayProp;

    @ValueMapValue
    public String aosDelayStep;

    @ValueMapValue
    public String aosDurationStep;

    @Override
    public String getTextcolor() {
        return textcolor;
    }

    @Override
    public String getBgcolor() {
        return bgcolor;
    }

    @Override
    public String getAosEffect() {
        return aosEffect;
    }

    @Override
    public String getAosDuration() {
        return aosDuration;
    }

    @Override
    public String getAosOffset() {
        return aosOffset;
    }

    @Override
    public String getAosDelay() {
        return aosDelay;
    }

    @Override
    public String getAosAnchor() {
        return aosAnchor;
    }

    @Override
    public String getAosAnchorPlacement() {
        return aosAnchorPlacement;
    }

    @Override
    public String getDisplayProp() {
        return displayProp;
    }

    @Override
    public String getAosDelayStep() {
      return aosDelayStep;
    }

    @Override
    public String getAosDurationStep() {
     return aosDurationStep;
    }

  @Override
  public List<Map<String, String>> getChildAosElementName() {
    List<Map<String, String>> aosElement = new ArrayList<>();
    Resource items = component.getChild("childAosField");
    if (items != null)
    {
      for (Resource obj : items.getChildren())
      {
        Map<String, String> mapObj = new HashMap<>();
        mapObj.put("aosChildElementName",
            obj.getValueMap().get("aosChildElementName", String.class));
        aosElement.add(mapObj);
      }
    }
    return aosElement;
  }

    
}




