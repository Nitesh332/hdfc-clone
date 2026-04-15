package com.hdfcbank.pws.core.constants;

@SuppressWarnings("CQRules:CQBP-71")
public class Literals {
    public static final String TRUE = "true";
    public static final String FALSE = "false";
    public static final String ACTIVATED = "activated";
    public static final String DISABLE_COMPARE = "disableCompare";
    public static final String ITEM = "item";
    public static final String TITLE = "title";
    public static final String INNER_DATA = "innerData";
    public static final String VALUE = "value";
    public static final String REFERENCE = "reference";
    public static final String BRAND_NAME = "HDFC Bank";
    public static final String PATH = "_path";
    public static final String BANNER_PRODUCT_SERVLET = "apps/hdfc/bannerProduct";
    public static final String BANNER_SERVICE_SERVLET = "apps/hdfc/bannerService";
    public static final String CARDS_SERVLET_SERVLET = "apps/hdfc/cards";
    public static final String CITY_SERVLET_SERVLET = "apps/hdfc/city";
    public static final String FAQ_CATEGORY_SERVLET = "apps/content/faqcategory";
    public static final String CONTENT_FRAGMENT_SERVLET = "apps/content/fragment";
    public static final String CREATE_CONTENT_FRAGMENT_SERVLET = "apps/hdfc/createcontentfragment";
    public static final String DYANAMIC_FAQ_SERVLET_SERVLET = "apps/hdfc/dynamic/faq";
    public static final String CARDS_SERVLET = "apps/hdfc/pdf";
    public static final String SITEMAP_SERVLET = "hdfcbankpws/components/page";
    public static final String UPLOAD_CSV_SERVLET = "apps/hdfc/uploadcsv";
    public static final String OFFERS_TEASER_OR_TAB_MODEL_EXCEPTION = "Offers Teaser or tab Model Exception: {}";
    public static final String RESPONSE = "response";
    public static final String HDFC_PWS_ERROR_PAGE="/content/hdfcbankpws/in/en/personal-banking/404";
    public static final String HDFC_ROOT_PATH="/content/hdfcbankpws/in/en";
    public static final String STATUS="status";
    public static final String MESSAGE="message";
    public static final String FMT="?fmt=";
    public static final String HTTP="http";

    public interface OffersTabOrTeaserService {
        String CATEGORY = "category";
        String SUB_CATEGORY = "subCategory";
        String AT_SIGN_TYPE = "@type";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface DynamicSchema {
        String SCRIPT = "</script>";
        String SLASH_JCR_CONTENT="/jcr:content";
        String MAIN_ENTITY_OF_PAGE="mainEntityOfPage";
        String SCRIPT_TYPE_APPLICATION_LD_JSON="<script type=\"application/ld+json\">";
        String DESCRIPTION="description";
        String HTTP_SCHEMA_ORG="http://schema.org";
        String CONTEXT="@context";
        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface HeaderMenuService {
        String LANGUAGE_CODE = "languageCode";
        String HREF = "href";
        String CATEGORY_PATH = "categoryPath";
        String LOGIN_LIST = "loginList";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface SlingModelService {
        String BREAK_POINT = "breakpoint";
        String RESPONSIVE = "responsive";
        String IMAGE_URL = "imageURL";
        String PRIMARY_CARD_CATEGORY = "primaryCardCategory";
        String SECONDARY_CARD_CATEGORY = "secondaryCardCategory";
        String ROOT_PATH_IS_NULL = "RootPath is null";
        String COMPARE_DATA = "compareData";
        String JCR_CONTENT_DATA = "/jcr:content/data";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }

    }

    public interface ServiceImpl {
        String OCCUPATION = "occupation";
        String CARD_TITLE = "cardTitle";
        String ID = "id";
        String FRAGMENT_REFERENCE = "fragmentReference";
        String BLOG_FRAGMENT_REFERENCE = "blogFragmentReference";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface ExtendedTeaser {
        String TEXT = "text";
        String LINK = "link";
        String LINK_TARGET = "linkTarget";
        String BORDER_COLOR = "borderColor";
        String ICON_CLASS_NAME = "iconClassName";
        String TEXT_COLOR = "textColor";
        String BG_COLOR = "bgColor";
        String CHECK_FOR_CODE = "checkForCode";
        String UNICODE = "unicode";
        String ENABLE_NO_FOLLOW = "enableNofollow";
        String CTA_CLASS_NAME = "ctaClassName";
        String HOVER_BG_COLOR = "hoverBgColor";
        String HOVER_TEXT_COLOR = "hoverTextColor";
        String CARD_NUMBER = "cardNumber";

        String VALUE_FORMAT = "valueFormat";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }

    }

    public interface Query {
        String LIKE = "]  LIKE '%";
        String OR_ASSET = " OR ( asset.[";
        String AND_ASSET = " AND (( asset.[";

        String SELECT_FORM_DAM_ASSET_AS_ASSET = "SELECT * FROM [dam:Asset] AS asset WHERE ISDESCENDANTNODE(asset,[";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface Response {
        String URL_LOC = "<url><loc>";
        String LOC = "</loc>";

        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface Sitemap {
        String LAST_MOD = "lastMod";
        String PRIORITY = "priority";
        String PAGE_URL = "pageUrl";
        String BASE_DAM_URL = "/content/dam/hdfcbankpws/in/en";
        String XMP_CREATE_DATE = "xmp:CreateDate";

        // Private constructor to prevent instantiation
        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public interface Pdf {
        String PARTICULARS = "particulars";
        String YEARS = "years";
        String QUARTERS = "quarters";
        String MONTHS="months";
        String  PDF_URL="pdfUrl";
        String PDF_IMAGE="pdfImage";
        default void responseConstants() {
            throw new UnsupportedOperationException("Utility class");
        }
    }

    public static final String BASEURL = "/content/hdfcbankpws/in/en";
    public static final String PERSONAL_BANKING="/content/hdfcbankpws/in/en/personal-banking";
    public static final String EXCEPTION_CONSTANT = "Exception : {}";
}
