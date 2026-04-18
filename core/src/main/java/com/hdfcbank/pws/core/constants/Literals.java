package com.hdfcbank.pws.core.constants;

public class Literals {
    public static final String TRUE="true";
    public static final String FALSE="false";

    public static final String ACTIVATED="activated";
    public static final String ITEM="item";
    public static final String REFERENCE="reference";
    public static final String BRAND_NAME="HDFC Bank";

    public interface OffersTabOrTeaserService{
        String ALL_OFFERS="allOffers";
        String CATEGORY="category";
        String ENABLE_IN_ALL_SECTION="enableInAllSection";

    }
    public interface HeaderMenuService{
        String INNER_DATA="innerData";
        String ICON_NAME="iconName";
        String ICON_ROOT_PATH="iconRootPath";
        String TAB_OPTION="tabOption";
        String TABS_ROOT_PATH="tabsRootPath";
        String LANGUAGE_CODE="languageCode";
        String HREF="href";
        String CATEGORY_PATH="categoryPath";
        String ENABLE_FOR_TABS_DATA_ATTRIBUTE="enableForTabsDataAttribute";
    }
    public interface SlingModelService {
        String BREAK_POINT="breakpoint";
        String RESPONSIVE="responsive";
        String IMAGE_URL="imageURL";
        String PRIMARY_CARD_CATEGORY="primaryCardCategory";
        String SECONDARY_CARD_CATEGORY="secondaryCardCategory";
        String ROOT_PATH_IS_NULL="RootPath is null";
        String COMPARE_DATA="compareData";
        String JCR_CONTENT_DATA="/jcr:content/data";

    }
    public interface ServiceImpl{
        String OCCUPATION="occupation";
        String CARD_TITLE="cardTitle";
        String ID="id";
        String FRAGMENT_REFERENCE="fragmentReference";
        String BLOG_FRAGMENT_REFERENCE="blogFragmentReference";
    }
    public interface ExtendedTeaser{
        String TEXT="text";
        String LINK="link";
        String LINK_TARGET="linkTarget";
        String BORDER_COLOR="borderColor";
        String ICON_CLASS_NAME="iconClassName";
        String TEXT_COLOR="textColor";
        String BG_COLOR="bgColor";
        String CHECK_FOR_CODE="checkForCode";
        String UNICODE="unicode";
        String ENABLE_NO_FOLLOW="enableNofollow";
        String CTA_CLASS_NAME="ctaClassName";
        String HOVER_BG_COLOR="hoverBgColor";
        String HOVER_TEXT_COLOR="hoverTextColor";
        String  CARD_NUMBER="cardNumber";

        String VALUE_FORMAT="valueFormat";


    }
    public interface Query{
        String LIKE="]  LIKE '%";
        String OR_ASSET=" OR ( asset.[";
        String AND_ASSET=" AND (( asset.[";

        String SELECT_FORM_DAM_ASSET_AS_ASSET="SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[";
    }
    public interface Response{
        String URL_LOC="<url><loc>";
        String LOC="</loc>";

    }
    public static final String BASEURL = "/content/hdfcbankpws/in/en";
    public static final String CQ_LASTMODIFED="cq:lastModified";
}
