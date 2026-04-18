package com.housingdevelopmentfinancecorp.core.models;

import java.util.List;
import java.util.Map;

import com.adobe.cq.wcm.core.components.commons.link.Link;
import com.adobe.cq.wcm.core.components.models.ListItem;

public interface ApplyLoanTeaserModel {

	String getDemo();

	List<Map<String, String>> getStats();

	boolean isActionsEnabled();

	List<ListItem> getActions();

	 Link getLink();

	boolean isImageLinkHidden();

	String getPretitle();

	String getTitle();

	boolean isTitleLinkHidden();

	String getDescription();

	String getTitleType();

	String getMobileImageFile();

}
