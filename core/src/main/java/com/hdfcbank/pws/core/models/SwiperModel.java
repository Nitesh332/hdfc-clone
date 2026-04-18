package com.hdfcbank.pws.core.models;

import com.adobe.cq.wcm.core.components.models.Carousel;
import com.adobe.cq.wcm.core.components.models.ListItem;
import com.adobe.cq.wcm.core.components.models.datalayer.ComponentData;


import java.util.List;
import java.util.Map;

public interface SwiperModel extends Carousel {

    Boolean getIsZoom();

    Boolean getIsdaptiveHeight();

    String getIsdelay();

    Boolean getInfinite();

    Boolean getForceToAxis();

    String getShadowOffsetMouse();

    String getShadowScaleMouse();

    String getSlideToScroll();

    Boolean getSlideShadowsMouse();

    String getNextArrow();

    Boolean getReplaceStateHas();

    String getKey();

    String getDirection();

    String getIsSpeed();

    Boolean getWatchState();

    Boolean getIsautoPlay();

    Boolean getIsdisableOnInteraction();

    Boolean getIspauseOnMouseEnter();

    Boolean getIsreverseDirection();

    Boolean getIsstopOnLastSlide();

    Boolean getIswaitForTransition();

    Boolean getEnabled();

    String getShadowOffsetController();

    Boolean getKeepQuery();

    String getShadowScale();

    Boolean getControl();

    Boolean getSliderNavigation();

    Boolean getShadow();

    Boolean getShadowMobile();

    Boolean getSlideShadowsCubeShadow();

    Boolean getShadowOffsetCube();

    Boolean getShadowScaleCube();

    Boolean getRotateCardShadow();

    Boolean getRotateCard();

    Boolean getRotateCardMobile();

    Boolean getSlideShadowsCard();

    Boolean getPerSlideOffset();

    String getPerSlideOffsetMobile();

    Boolean getNext();

    Boolean getNextMobile();

    Boolean getPrev();

    Boolean getPrevMobile();

    Boolean getPerspective();

    Boolean getPerspectiveMobile();

    Boolean getShadowPerProgress();

    Boolean getShadowPerProgressMobile();

    String getLimitProgress();

    String getLimitProgressMobile();

    String getProgressMultiplier();

    String getProgressMultiplierMobile();

    Boolean getLimitRotation();

    Boolean getLimitRotationMobile();

    Boolean getSlideShadowsFlip();

    Boolean getCrossFade();

    Boolean getcrossFadeMobile();

    Boolean getCoverEffect();

    Boolean getSlideShadowsCover();

    String getDepth();

    String getDepthMobile();

    String getModifier();

    String getModifierMobile();

    String getRotateCover();

    String getRotateCoverMobile();

    String getSlidesPerViewCardMobile();
    
    String getPerSlideRotateMobile();

    String getScale();

    String getScaleMobile();

    String getStretch();

    String getStretchMobile();

    Boolean getEnablePagination();

    Boolean getCheck();

    Boolean getCenteredSlides();

     Boolean getcenteredSlidesMobile();

    String getIndicatorShapes();

    String getSlidesPerView();

    Boolean getSlidesPerViewAuto();

    String getSpaceBetween();

    String getIndicatoreffects();

    String getIndcatorEffectsMobile();

    String getAccessibilityLabel();

    Boolean getWrapperForBtn();

    String getAccessibilityPrevious();

    String getAccessibilityNext();

    String getAccessibilityPlay();

    String getAccessibilityPause();

    String getAccessibilityTablist();

    String getBreakpoints();

    String getCenterPadding();
    String getJsonObject();

    String getCssEase();

    String getIsSlideToShowMulti();

    List<Map<String, String>> getResponsiveGrid();

    public List<ListItem> getItems();

    public String getId();

    public ComponentData getData();
}