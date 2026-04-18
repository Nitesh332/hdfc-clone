package com.hdfcbank.pws.core.models.impl;

import com.adobe.cq.wcm.core.components.models.Carousel;
import com.adobe.cq.wcm.core.components.models.ListItem;
import com.adobe.cq.wcm.core.components.models.datalayer.ComponentData;
import com.hdfcbank.pws.core.models.SwiperModel;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.annotation.PostConstruct;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ChildResource;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.Self;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;
import org.apache.sling.models.factory.ModelFactory;

@Model(adaptables = { SlingHttpServletRequest.class }, adapters = {
        SwiperModel.class }, resourceType = SwiperImpl.RESOURCE_TYPE, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class SwiperImpl implements SwiperModel {

    protected static final String RESOURCE_TYPE = "mysite/components/swiper";
    private Carousel carousel;
    @OSGiService
    private ModelFactory modelFactory;
    @ChildResource(name = "multiFieldset")
    Resource responsiveFieldResource;
    @Self
    Resource compResource;
    @Self
    SlingHttpServletRequest request;
    @ValueMapValue
    Boolean isZoom;

    @ValueMapValue
    Boolean isAdaptiveHeight;

    @ValueMapValue
    Boolean forceToAxis;

    @ValueMapValue
    String shadowOffsetMouse;

    @ValueMapValue
    String shadowScaleMouse;

    @ValueMapValue
    String slideToScroll;

    @ValueMapValue
    Boolean slideShadowsMouse;

    @ValueMapValue
    String nextArrow;

    @ValueMapValue
    Boolean replaceStateHas;

    @ValueMapValue
    String key;

    @ValueMapValue
    String isdelay;

    @ValueMapValue
    String isspeed;

    @ValueMapValue
    Boolean watchState;

    @ValueMapValue
    Boolean isautoPlay;

    @ValueMapValue
    Boolean isInfinite;

    @ValueMapValue
    Boolean isdisableOnInteraction;
    @ValueMapValue
    Boolean ispauseOnMouseEnter;

    @ValueMapValue
    Boolean isreverseDirection;

    @ValueMapValue
    Boolean isstopOnLastSlide;

    @ValueMapValue
    Boolean iswaitForTransition;

    @ValueMapValue
    Boolean enabled;

    @ValueMapValue
    String shadowOffsetController;

    @ValueMapValue
    Boolean keepQuery;

    @ValueMapValue
    String shadowScale;

    @ValueMapValue
    Boolean control;

    @ValueMapValue
    Boolean sliderNavigation;

    @ValueMapValue
    Boolean shadow;

    @ValueMapValue
    Boolean shadowMobile;

    @ValueMapValue
    Boolean slideShadowsCubeShadow;

    @ValueMapValue
    Boolean shadowOffsetCube;

    @ValueMapValue
    Boolean shadowScaleCube;

    @ValueMapValue
    Boolean rotateCardShadow;

    @ValueMapValue
    Boolean slideShadowsCard;

    @ValueMapValue
    Boolean perSlideOffset;
    @ValueMapValue
    String perSlideOffsetMobile;

    @ValueMapValue
    String perSlideRotateMobile;

    @ValueMapValue
    Boolean next;
    @ValueMapValue
    Boolean nextMobile;

    @ValueMapValue
    Boolean prev;
    @ValueMapValue
    Boolean prevMobile;

    @ValueMapValue
    Boolean perspective;
    @ValueMapValue
    Boolean perspectiveMobile;

    @ValueMapValue
    Boolean shadowPerProgress;
    @ValueMapValue
    Boolean shadowPerProgressMobile;

    @ValueMapValue
    String limitProgress;
    @ValueMapValue
    String limitProgressMobile;

    @ValueMapValue
    String progressMultiplier;
    @ValueMapValue
    String progressMultiplierMobile;

    @ValueMapValue
    Boolean limitRotation;
    @ValueMapValue
    Boolean limitRotationMobile;

    @ValueMapValue
    Boolean slideShadowsFlip;

    @ValueMapValue
    Boolean coverEffect;

    @ValueMapValue
    Boolean crossFade;
    @ValueMapValue
    Boolean crossFadeMobile;

    @ValueMapValue
    Boolean rotateCard;
    @ValueMapValue
    Boolean rotateCardMobile;

    @ValueMapValue
    Boolean slideShadowsCover;

    @ValueMapValue
    String stretch;
    @ValueMapValue
    String stretchMobile;

    @ValueMapValue
    String depth;
    @ValueMapValue
    String depthMobile;
    @ValueMapValue
    String modifier;
    @ValueMapValue
    String modifierMobile;

    @ValueMapValue
    String rotateCover;
    @ValueMapValue
    String rotateCoverMobile;

    @ValueMapValue
    String accessibilityPrevious;

    @ValueMapValue
    String scale;

    @ValueMapValue
    String scaleMobile;

    @ValueMapValue
    String accessibilityLabel;

    @ValueMapValue
    String accessibilityNext;

    @ValueMapValue
    String accessibilityTablist;

    @ValueMapValue
    String indicatoreffects;

    @ValueMapValue
    String indicatorEffectsMobile;
    @ValueMapValue
    String indicatorShapes;

    @ValueMapValue
    String breakpoints;

    @ValueMapValue
    String accessibilityPause;

    @ValueMapValue
    String accessibilityPlay;

    @ValueMapValue
    String centerPadding;

    @ValueMapValue
    String cssEase;

    @ValueMapValue
    Boolean enablePagination;

    @ValueMapValue
    Boolean check;

    @ValueMapValue
    String isSlideToShowMulti;

    @ValueMapValue
    String direction;

    @ValueMapValue
    String slidesPerView;
    
    @ValueMapValue
    Boolean sliderPerViewAuto;

    @ValueMapValue
    String spaceBetween;

    @ValueMapValue
    Boolean wrapperForBtn;

    @ValueMapValue
    Boolean centeredSlides;

     @ValueMapValue
    Boolean centeredSlidesMobile;

    @ValueMapValue
    String slidesPerViewCardMobile;
    @ValueMapValue
    String jsonObject;

    @Override
    public Boolean getIsZoom() {
        return isZoom;
    }

    @Override
    public Boolean getIsdaptiveHeight() {
        return isAdaptiveHeight;
    }

    @Override
    public Boolean getForceToAxis() {
        return forceToAxis;
    }

    @Override
    public String getShadowOffsetMouse() {
        return shadowOffsetMouse;
    }

    @Override
    public String getShadowScaleMouse() {
        return shadowScaleMouse;
    }

    @Override
    public String getSlideToScroll() {
        return slideToScroll;
    }

    @Override
    public Boolean getSlideShadowsMouse() {
        return slideShadowsMouse;
    }

    @Override
    public String getNextArrow() {
        return nextArrow;
    }

    @Override
    public Boolean getReplaceStateHas() {
        return replaceStateHas;
    }

    @Override
    public String getKey() {
        return key;
    }

    @Override
    public String getDirection() {
        return direction;
    }

    @Override
    public String getIsdelay() {
        return isdelay;
    }

    @Override
    public Boolean getInfinite() {
        return isInfinite;
    }

    @Override
    public String getIsSpeed() {
        return isspeed;
    }

    @Override
    public Boolean getWatchState() {
        return watchState;
    }

    @Override
    public Boolean getIsautoPlay() {
        return isautoPlay;
    }

    @Override
    public Boolean getIsdisableOnInteraction() {
        return isdisableOnInteraction;
    }

    @Override
    public Boolean getIspauseOnMouseEnter() {
        return ispauseOnMouseEnter;
    }

    @Override
    public Boolean getIsreverseDirection() {
        return isreverseDirection;
    }

    @Override
    public Boolean getIsstopOnLastSlide() {
        return isstopOnLastSlide;
    }

    @Override
    public Boolean getIswaitForTransition() {
        return iswaitForTransition;
    }

    @Override
    public Boolean getEnabled() {
        return enabled;
    }

    @Override
    public String getShadowOffsetController() {
        return shadowOffsetController;
    }

    @Override
    public Boolean getKeepQuery() {
        return keepQuery;
    }

    @Override
    public String getShadowScale() {
        return shadowScale;
    }

    @Override
    public String getSpaceBetween() {
        return spaceBetween;
    }

    @Override
    public List<ListItem> getItems() {
        return carousel.getItems();
    }

    @Override
    public String getId() {
        return carousel.getId();
    }

    @Override
    public Boolean getControl() {
        return control;
    }

    @Override
    public Boolean getSliderNavigation() {
        return sliderNavigation;
    }

    @Override
    public Boolean getShadow() {
        return shadow;
    }

    @Override
    public Boolean getShadowMobile() {
        return shadowMobile;
    }

    @Override
    public Boolean getSlideShadowsCubeShadow() {
        return slideShadowsCubeShadow;
    }

    @Override
    public Boolean getShadowOffsetCube() {
        return shadowOffsetCube;
    }

    @Override
    public Boolean getShadowScaleCube() {
        return shadowScaleCube;
    }

    @Override
    public Boolean getRotateCardShadow() {
        return rotateCardShadow;
    }

    @Override
    public Boolean getRotateCard() {
        return rotateCard;
    }

    @Override
    public Boolean getRotateCardMobile() {
        return rotateCardMobile;
    }

    @Override
    public Boolean getSlideShadowsCard() {
        return slideShadowsCard;
    }

    @Override
    public String getSlidesPerViewCardMobile() {
        return slidesPerViewCardMobile;
    }

    @Override
    public Boolean getPerSlideOffset() {
        return perSlideOffset;
    }

    @Override
    public String getPerSlideOffsetMobile() {
        return perSlideOffsetMobile;
    }

    @Override
    public String getPerSlideRotateMobile() {
        return perSlideRotateMobile;
    }

    @Override
    public Boolean getNext() {
        return next;
    }

    @Override
    public Boolean getNextMobile() {
        return nextMobile;
    }

    @Override
    public Boolean getPrev() {
        return prev;
    }

    @Override
    public Boolean getPrevMobile() {
        return prevMobile;
    }

    @Override
    public Boolean getPerspective() {
        return perspective;
    }

    @Override
    public Boolean getPerspectiveMobile() {
        return perspectiveMobile;
    }

    @Override
    public Boolean getShadowPerProgress() {
        return shadowPerProgress;
    }

    @Override
    public Boolean getShadowPerProgressMobile() {
        return shadowPerProgressMobile;
    }

    @Override
    public String getLimitProgress() {
        return limitProgress;
    }

    @Override
    public String getLimitProgressMobile() {
        return limitProgressMobile;
    }

    @Override
    public String getProgressMultiplier() {
        return progressMultiplier;
    }

    @Override
    public String getProgressMultiplierMobile() {
        return progressMultiplierMobile;
    }

    @Override
    public Boolean getLimitRotation() {
        return limitRotation;
    }

    @Override
    public Boolean getLimitRotationMobile() {
        return limitRotationMobile;
    }

    @Override
    public Boolean getSlideShadowsFlip() {
        return slideShadowsFlip;
    }

    @Override
    public Boolean getCrossFade() {
        return crossFade;
    }

    @Override
    public Boolean getcrossFadeMobile() {
        return crossFadeMobile;
    }

    @Override
    public Boolean getCoverEffect() {
        return coverEffect;
    }

    @Override
    public Boolean getSlideShadowsCover() {
        return slideShadowsCover;
    }

    @Override
    public String getDepth() {
        return depth;
    }

    @Override
    public String getDepthMobile() {
        return depthMobile;
    }

    @Override
    public String getModifier() {
        return modifier;
    }

    @Override
    public String getModifierMobile() {
        return modifierMobile;
    }

    @Override
    public String getRotateCover() {
        return rotateCover;
    }

    @Override
    public String getRotateCoverMobile() {
        return rotateCoverMobile;
    }

    @Override
    public String getStretch() {
        return stretch;
    }

    @Override
    public String getStretchMobile() {
        return stretchMobile;
    }

    @Override
    public Boolean getEnablePagination() {
        return enablePagination;
    }

    @Override
    public Boolean getCheck() {
        return check;
    }

    @Override
    public String getScale() {
        return scale;
    }

    @Override
    public String getScaleMobile() {
        return scaleMobile;
    }

    @Override
    public String getIndicatorShapes() {
        return indicatorShapes;
    }

    @Override
    public String getIndcatorEffectsMobile() {

        return indicatorEffectsMobile;
    }

    @Override
    public String getIndicatoreffects() {

        return indicatoreffects;
    }

    public ComponentData getData() {
        return carousel.getData();
    }

    @Override
    public String getAccessibilityLabel() {
        return accessibilityLabel;
    }

    @Override
    public Boolean getWrapperForBtn() {
        return wrapperForBtn;
    }

    @Override
    public Boolean getCenteredSlides() {
        return centeredSlides;
    }

     @Override
    public Boolean getcenteredSlidesMobile() {
        return centeredSlidesMobile;
    }

    @Override
    public String getAccessibilityPrevious() {
        return accessibilityPrevious;
    }

    @Override
    public String getSlidesPerView() {
        return slidesPerView;
    }

    @Override
    public Boolean getSlidesPerViewAuto() {
        return sliderPerViewAuto;
    }

    @Override
    public String getAccessibilityNext() {
        return accessibilityNext;
    }

    @Override
    public String getAccessibilityPlay() {
        return accessibilityPlay;
    }

    @Override
    public String getAccessibilityPause() {
        return accessibilityPause;
    }

    @Override
    public String getAccessibilityTablist() {
        return accessibilityTablist;
    }

    @Override
    public String getBreakpoints() {
        return breakpoints;
    }

    @Override
    public String getCenterPadding() {
        return centerPadding;
    }

    @Override
    public String getCssEase() {
        return cssEase;
    }

    @Override
    public String getIsSlideToShowMulti() {
        return isSlideToShowMulti;
    }
    @Override
    public String getJsonObject() {
        return jsonObject;
    }

    @Override
    public List<Map<String, String>> getResponsiveGrid() {
        List<Map<String, String>> responsiveMultiField = new ArrayList<>();

        if (responsiveFieldResource != null) {
            for (Resource containerFieldDetails : responsiveFieldResource.getChildren()) {
                Map<String, String> multiFieldListMap = new HashMap<>();
                multiFieldListMap.put("breakpoints",
                        containerFieldDetails.getValueMap().get("breakpoints", String.class));
                multiFieldListMap.put("sliderperview",
                        containerFieldDetails.getValueMap().get("sliderperview", String.class));
                multiFieldListMap.put("spaceBetween",
                        containerFieldDetails.getValueMap().get("spaceBetween", String.class));
                multiFieldListMap.put("isDotMulti",
                        containerFieldDetails.getValueMap().get("isDotMulti", String.class));
                multiFieldListMap.put("isArrowMulti",
                        containerFieldDetails.getValueMap().get("isArrowMulti", String.class));
                multiFieldListMap.put("direction", containerFieldDetails.getValueMap().get("direction", String.class));
                multiFieldListMap.put("centeredSlidemobile", containerFieldDetails.getValueMap().get("centeredSlidemobile", String.class));
                multiFieldListMap.put("offsetAfter", containerFieldDetails.getValueMap().get("offsetAfter", String.class));
                multiFieldListMap.put("freeMode", containerFieldDetails.getValueMap().get("freeMode", String.class));
                multiFieldListMap.put("shortSwipes", containerFieldDetails.getValueMap().get("shortSwipes", String.class));
                multiFieldListMap.put("watchSlidesProgress", containerFieldDetails.getValueMap().get("watchSlidesProgress", String.class));
                multiFieldListMap.put("slidesPerGroup", containerFieldDetails.getValueMap().get("slidesPerGroup", String.class));
                
                responsiveMultiField.add(multiFieldListMap);
            }
            return responsiveMultiField;
        }
        return responsiveMultiField;
    }

    @PostConstruct
    public void init() {
        this.compResource = request.getResource();
        carousel = modelFactory.getModelFromWrappedRequest(request, request.getResource(), Carousel.class);
    }

}