package com.hdfcbank.pws.core.services.impl;

import static com.hdfcbank.pws.core.models.TestTabModel.checkNodeProperty;
import static com.hdfcbank.pws.core.utils.QueryUtility.executeQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.fetchAssetList;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateAssetQuery;
import static com.hdfcbank.pws.core.utils.QueryUtility.generateQuarterSort;

import java.text.DecimalFormat;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.jcr.Session;

import com.hdfcbank.pws.core.config.PdfConfig;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.dam.api.Asset;
import com.day.cq.dam.api.DamConstants;
import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import com.hdfcbank.pws.core.constants.Literals;
import com.hdfcbank.pws.core.services.PDFService;
import com.hdfcbank.pws.core.services.ResourceHelper;

@Component(service = PDFService.class, immediate = true)
public class PDFServiceImpl implements PDFService {
    private final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;

    @Reference
    PdfConfig pdfConfig;

    @Override
    public Map<String, Object> getLanguageCFData(String rootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            List<Map<String, Object>> cfList = new LinkedList<>();
            List<String> fetch = fetchAssetList(executeQuery(generateAssetQuery(rootPath), session));
            for (String s : fetch) {
                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
                } else {
                    Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>());
                    if (!stringObjectMap.isEmpty()) {
                        cfList.add(stringObjectMap);
                    }
                }
            }
            return getFormatData(cfList);
        } catch (RuntimeException e) {
            log.error(Literals.EXCEPTION_CONSTANT, e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        return Collections.emptyMap();
    }
    @SuppressWarnings("java:S3776")
    @Override
    public List<Map<String, Object>> getContentFragmentData(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        List<Map<String, Object>> cfList = new LinkedList<>();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            List<String> fetch = fetchAssetList(executeQuery(generateQuarterSort(cfRootPath), session));
            for (String s : fetch) {

                log.debug("Reqest URL :{} ", s);
                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
                } else {
                    Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>());
                    if (!stringObjectMap.isEmpty()) {
                        cfList.add(stringObjectMap);
                    }
                }
            }
        } catch (RuntimeException e) {
            log.error(Literals.EXCEPTION_CONSTANT, e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        SimpleDateFormat sdf = new SimpleDateFormat(HdfcPwsConstants.DATE_FORMAT);
        cfList.sort(new Comparator<Map<String, Object>>() {
            @Override
            public int compare(Map<String, Object> o1, Map<String, Object> o2) {
                String dateStr1 = (String) o1.get("date");
                String dateStr2 = (String) o2.get("date");
                Date date1 = parseDate(dateStr1, sdf);
                Date date2 = parseDate(dateStr2, sdf);
                return compareDates(date1, date2);
            }

            public Date parseDate(String dateStr, SimpleDateFormat sdf) {
                try {
                    if (dateStr == null || dateStr.trim().isEmpty()) {
                        return null;
                    }
                    if (sdf == null) {
                        log.error("SimpleDateFormat cannot be null");
                        return null;
                    }
                    return sdf.parse(dateStr);
                } catch (ParseException e) {
                    log.error("ParseException : {}", e.getMessage());
                }
                return null;
            }

            private int compareDates(Date date1, Date date2) {
                if (date1 == null && date2 == null) {
                    return 0;
                }
                if (date1 == null) {
                    return 1;
                }
                if (date2 == null) {
                    return -1;
                }
                return date2.compareTo(date1);
            }
        });

        return cfList;
    }

    @SuppressWarnings("java:S3776")
    @Override
    public List<Map<String, String>> foldersDate(String rootPath) {
        List<Map<String, String>> list = new ArrayList<>();
        ResourceResolver resourceResolver = resourceHelper.getResourceResolver();
        Resource cfResource = resourceResolver.getResource(rootPath);
        try {
            if (Objects.nonNull(cfResource)) {
                Node node = cfResource.adaptTo(Node.class);
                if (Objects.nonNull(node)) {
                    NodeIterator nodeIterator = node.getNodes();
                    while (nodeIterator.hasNext()) {
                        Map<String, String> formVariation = new LinkedHashMap<>();
                        Node nextNode = nodeIterator.nextNode();
                        String data = nextNode.getPath();
                        String[] years = data.split(HdfcPwsConstants.FORWARD_SLASH);
                        String year = years[years.length - 1];
                        String yearValue;
                        if (Objects.nonNull(year) && !year.equalsIgnoreCase(JcrConstants.JCR_CONTENT)) {
                            Node jcrContent = nextNode.getNode(JcrConstants.JCR_CONTENT);
                            if (jcrContent.hasProperty(JcrConstants.JCR_TITLE)) {
                                Property titleNode = jcrContent.getProperty(JcrConstants.JCR_TITLE);
                                yearValue = titleNode.getString();
                                formVariation.put(year, yearValue);
                            }
                        }
                        if(!formVariation.isEmpty()) {
                            list.add(formVariation);
                        }
                    }
                }
            }
            list.sort((map1, map2) -> {
                Integer year1 = findYear(map1);
                Integer year2 = findYear(map2);
                return year2.compareTo(year1);
            });
        } catch (RuntimeException | RepositoryException e) {
            log.error("Exception {}", e.getMessage());
        } finally {
            if (resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }

        return list;
    }
    @SuppressWarnings("java:S3776")
    @Override
    public JsonObject getCFData(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        List<Map<String, Object>> cfList = new LinkedList<>();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            List<String> fetch = fetchAssetList(executeQuery(generateQuarterSort(cfRootPath), session));
            for (String s : fetch) {
                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
                } else {
                    Map<String, Object> stringObjectMap = getFragmentData(resource, new HashMap<>());
                    if (!stringObjectMap.isEmpty()) {
                        cfList.add(stringObjectMap);
                    }
                }
            }
        } catch (RuntimeException e) {
            log.error(Literals.EXCEPTION_CONSTANT, e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
        SimpleDateFormat sdf = new SimpleDateFormat(HdfcPwsConstants.DATE_FORMAT);
        cfList.sort(new Comparator<Map<String, Object>>() {
            @Override
            public int compare(Map<String, Object> o1, Map<String, Object> o2) {
                String dateStr1 = (String) o1.get("date");
                String dateStr2 = (String) o2.get("date");
                Date date1 = parseDate(dateStr1, sdf);
                Date date2 = parseDate(dateStr2, sdf);
                return compareDates(date1, date2);
            }

            private Date parseDate(String dateStr, SimpleDateFormat sdf) {
                if (dateStr == null || dateStr.trim().isEmpty()) {
                    return null;
                }
                try {
                    return sdf.parse(dateStr);
                } catch (ParseException e) {
                    return null;
                }
            }

            private int compareDates(Date date1, Date date2) {
                if (date1 == null && date2 == null) {
                    return 0;
                }
                if (date1 == null) {
                    return 1;
                }
                if (date2 == null) {
                    return -1;
                }
                return date2.compareTo(date1);
            }
        });

        return convertIntoJsonObject(cfList);
    }

    public JsonObject convertIntoJsonObject(List<Map<String, Object>> listMap) {
        Gson gson = new Gson();
        JsonArray jsonArray = new JsonArray();
        for (Map<String, Object> map : listMap) {
            JsonObject jsonObject = gson.toJsonTree(map).getAsJsonObject();
            jsonArray.add(jsonObject);
        }
        JsonObject finalJsonObject = new JsonObject();
        finalJsonObject.add("response", jsonArray);
        return finalJsonObject;
    }
    @SuppressWarnings("java:S3776")
    @Override
    public Map<String, Object> getCFInvestorData(String cfRootPath) {
        ResourceResolver resourceResolver = null;
        Session session = null;
        List<Map<String, Object>> cfList = new LinkedList<>();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            List<String> fetch = fetchAssetList(executeQuery(generateAssetQuery(cfRootPath), session));
            for (String s : fetch) {
                Resource resource = resourceResolver.getResource(s);
                if (Objects.isNull(resource)) {
                    JsonObject responseObj = new JsonObject();
                    responseObj.addProperty(HdfcPwsConstants.MESSAGE, HdfcPwsConstants.PROVIDED_PATH_EXIST_IN_THE_REPO);
                } else {
                    Map<String, Object> stringObjectMap = getFragmentData(resource, new LinkedHashMap<>());
                    if (!stringObjectMap.isEmpty()) {
                        cfList.add(stringObjectMap);
                    }
                }
            }
        } catch (RuntimeException e) {
            log.error(Literals.EXCEPTION_CONSTANT, e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }

        SimpleDateFormat sdf = new SimpleDateFormat(HdfcPwsConstants.DATE_FORMAT);
        cfList.sort(new Comparator<Map<String, Object>>() {
            @Override
            public int compare(Map<String, Object> o1, Map<String, Object> o2) {
                String dateStr1 = (String) o1.get("date");
                String dateStr2 = (String) o2.get("date");

                Date date1 = parseDate(dateStr1, sdf);
                Date date2 = parseDate(dateStr2, sdf);

                return compareDates(date1, date2);
            }

            private Date parseDate(String dateStr, SimpleDateFormat sdf) {
                if (dateStr == null || dateStr.trim().isEmpty()) {
                    return null;
                }
                try {
                    return sdf.parse(dateStr);
                } catch (ParseException e) {
                    return null;
                }
            }

            private int compareDates(Date date1, Date date2) {
                if (date1 == null && date2 == null) {
                    return 0;
                }
                if (date1 == null) {
                    return 1;
                }
                if (date2 == null) {
                    return -1;
                }
                return date1.compareTo(date2);
            }
        });

        return getFormatData(cfList);
    }

    public Map<String, Object> getFragmentData(Resource resource, Map<String, Object> map) {
        Asset asset = resource.adaptTo(Asset.class);
        Node node = resource.adaptTo(Node.class);
        String nodeURL = "";
        String yearsValue = "";
        if (Objects.nonNull(asset)) {
            try {
                log.debug("Asset Name : {}", node.getPath());
                Node damContent = node.getNode(JcrConstants.JCR_CONTENT);
                log.debug("Asset Content Path : {}", damContent.getPath());
                if (!damContent.hasProperty("contentFragment")) {
                    map.put(Literals.Pdf.PDF_URL, resource.getPath());
                    map.put(Literals.Pdf.PDF_IMAGE,pdfConfig.setIconForUrl(resource.getPath()));
                    if (asset.getMetadata().containsKey(DamConstants.DC_TITLE)) {
                        map.put("pdfTitle", asset.getMetadataValue(DamConstants.DC_TITLE));
                    }
                    if (asset.getMetadata().containsKey(DamConstants.DAM_SIZE)) {
                        map.put("pdfSize", convertAndDisplay(asset.getMetadataValue(DamConstants.DAM_SIZE)));
                    }
                    Node damProperty = damContent.getNode("metadata");
                    log.debug("dam Node Property PDF path --> {}", damProperty.getPath());
                    map.put("date", checkNodeProperty(damProperty, "date").split("T")[0]);
                    map.put("subDescription", checkNodeProperty(damProperty, "subDescription"));
                    map.put("description", checkNodeProperty(damProperty, "description"));
                    map.put("isSocialShareable", checkNodeProperty(damProperty, "isSocialShareable"));
                    map.put("isPreviewAvaliable", checkNodeProperty(damProperty, "isPreviewAvaliable"));
                    map.put("isPdfDowloadable", checkNodeProperty(damProperty, "isPdfDowloadable"));
                    map.put("disablePdfDownload", checkNodeProperty(damProperty, "disablePdfDownload"));
                    map.put("disableSocialShare", checkNodeProperty(damProperty, "disableSocialShare"));
                    map.put("disablePdfPreview", checkNodeProperty(damProperty, "disablePdfPreview"));
                    map.put("monthTitle", checkNodeProperty(getParticularsNode(node), JcrConstants.JCR_TITLE));
                    log.debug("Parent Node Path :  {}", node.getParent().getPath());
                    Node particulars = node.getParent().getParent().getNode(JcrConstants.JCR_CONTENT);
                    log.debug("Particulars Path : {}", particulars.getPath());
                    map.put("particularTile", checkNodeProperty(getParticularTile(node), JcrConstants.JCR_TITLE));
                    map.put(Literals.Pdf.PARTICULARS, checkNodeProperty(particulars, JcrConstants.JCR_TITLE));
                    Node years = node.getParent().getParent().getParent().getNode(JcrConstants.JCR_CONTENT);
                    log.debug("Years Path : {}", years.getPath());
                    yearsValue = years.getPath();
                    map.put("yearsTile", checkNodeProperty(years, JcrConstants.JCR_TITLE));
                    map.put("additionalData", checkNodeProperty(damProperty, "additionalData"));
                } else {
                    getData(resource, map);
                }
                addYearInMap(map, resource.getPath());
            } catch (RepositoryException | RuntimeException e) {
                log.error("PDF URL : {}", resource.getPath());
                log.error("nodeURL : {}", nodeURL);
                log.error(Literals.EXCEPTION_CONSTANT, e.getMessage());
                log.error("Years : {}", yearsValue);
            }

        }

        return map;
    }

    Node getParticularsNode(Node node) throws RepositoryException {
        Node parentNode = node.getParent();
        return parentNode.getNode(JcrConstants.JCR_CONTENT);
    }

    Node getParticularTile(Node node) throws RepositoryException {
        Node parentNode = node.getParent();
        Node titleNode = parentNode.getParent();
        return titleNode.getNode(JcrConstants.JCR_CONTENT);
    }

    public Map<String, Object> getFormatData(List<Map<String, Object>> cfResponse) {
        Map<String, Object> years = new HashMap<>();
        List<String> quarterOrder = Arrays.asList("q1-jan-mar", "q2-apr-jun", "q3-jul-sep", "q4-oct-dec");

        for (Map<String, Object> response : cfResponse) {
            String year = (String) response.get(Literals.Pdf.YEARS);
            String particulars = (String) response.get(Literals.Pdf.PARTICULARS);
            String quarter = (String) response.get(Literals.Pdf.QUARTERS);

            years.computeIfAbsent(year, k -> new LinkedList<>());

            List<Map<String, Object>> yearList = (List<Map<String, Object>>) years.get(year);
            Map<String, Object> particularsMap = findParticulars(yearList, particulars);

            if (particularsMap != null) {
                List<Map<String, Object>> particularList = (List<Map<String, Object>>) particularsMap
                        .get(Literals.INNER_DATA);
                Map<String, Object> quarterMap = findQuarter(particularList, quarter);

                if (quarterMap != null) {
                    List<Map<String, Object>> data = (List<Map<String, Object>>) quarterMap.get(quarter);
                    data.add(response);
                } else {
                    Map<String, Object> newQuarterMap = new LinkedHashMap<>();
                    List<Map<String, Object>> dataList = new LinkedList<>();
                    dataList.add(response);
                    newQuarterMap.put(quarter, dataList);
                    particularList.add(newQuarterMap);
                }
            } else {
                Map<String, Object> newParticulars = new HashMap<>();
                newParticulars.put(Literals.Pdf.PARTICULARS, particulars);
                List<Map<String, Object>> newInnerList = new LinkedList<>();
                Map<String, Object> newQuarterMap = new HashMap<>();
                List<Map<String, Object>> quarterList = new LinkedList<>();
                quarterList.add(response);
                newQuarterMap.put(quarter, quarterList);
                newInnerList.add(newQuarterMap);
                newParticulars.put(Literals.INNER_DATA, newInnerList);
                yearList.add(newParticulars);
            }
        }
        sortYears(years, quarterOrder);
        return years;
    }

    public Map<String, Object> findParticulars(List<Map<String, Object>> yearList, String particulars) {
        for (Map<String, Object> particular : yearList) {
            if (particular.get(Literals.Pdf.PARTICULARS).toString().equalsIgnoreCase(particulars)) {
                return particular;
            }
        }
        return Collections.emptyMap();
    }

    public Map<String, Object> findQuarter(List<Map<String, Object>> particularList, String quarter) {
        for (Map<String, Object> quarterMap : particularList) {
            if (quarterMap.containsKey(quarter)) {
                return quarterMap;
            }
        }
        return Collections.emptyMap();
    }

    public void sortYears(Map<String, Object> years, List<String> quarterOrder) {
        for (Object value : years.values()) {
            List<Map<String, Object>> yearList = (List<Map<String, Object>>) value;
            yearList.sort((m1, m2) -> {
                String q1 = (String) m1.get(Literals.Pdf.QUARTERS);
                String q2 = (String) m2.get(Literals.Pdf.QUARTERS);
                return Integer.compare(quarterOrder.indexOf(q1), quarterOrder.indexOf(q2));
            });
        }
    }

    public String convertAndDisplay(String value) {
        long bytes = Long.parseLong(value);
        if (bytes < 1024) {
            return bytes + "bytes";
        } else if (bytes < 1024 * 1024) {
            double kilobytes = bytesToKilobytes(bytes);
            return formatMB(kilobytes) + "KB";
        } else {
            double megabytes = bytesToMegabytes(bytes);
            return formatMB(megabytes) + "MB";
        }
    }

    public static String formatMB(double mb) {
        DecimalFormat df = new DecimalFormat("#.00");
        return df.format(mb);
    }

    public static double bytesToKilobytes(long bytes) {
        return bytes / 1024.0;
    }

    public static double bytesToMegabytes(long bytes) {
        return bytes / (1024.0 * 1024.0);
    }

    public static Map<String, Object> addYearInMap(Map<String, Object> dataMapping, String path) {
        String[] parts = path.split(HdfcPwsConstants.FORWARD_SLASH);
        if (parts.length >= 4) {
            dataMapping.put("months", parts[parts.length - 2]);
            dataMapping.put(Literals.Pdf.QUARTERS, parts[parts.length - 2]);
            dataMapping.put(Literals.Pdf.YEARS, parts[parts.length - 4]);
        }
        return dataMapping;
    }

    public static JsonObject addYearInObject(JsonObject dataObject, String path) {
        String[] parts = path.split(HdfcPwsConstants.FORWARD_SLASH);
        if (parts.length >= 4) {
            // Extract the last four values
            dataObject.addProperty("months", parts[parts.length - 2]);
            dataObject.addProperty(Literals.Pdf.QUARTERS, parts[parts.length - 3]);
            dataObject.addProperty(Literals.Pdf.YEARS, parts[parts.length - 4]);
            dataObject.addProperty(Literals.Pdf.PARTICULARS, parts[parts.length - 3]);
            // months,quarters,particulars,years
        }
        return dataObject;
    }

    public Map<String, Object> getData(Resource resource, Map<String, Object> dataMapping) throws RepositoryException {
        Node node = resource.adaptTo(Node.class);
        ContentFragment contentFragment;
        if (resource.getResourceType().equals(DamConstants.NT_DAM_ASSET)) {
            contentFragment = resource.adaptTo(ContentFragment.class);
            Iterator<ContentElement> elements = contentFragment.getElements();
            while (elements.hasNext()) {
                ContentElement contentElement = elements.next();
                if (contentElement.getName().equalsIgnoreCase("date")) {
                    dataMapping.put(contentElement.getName(), contentElement.getContent().split("T")[0]);
                } else if(contentElement.getName().equalsIgnoreCase(Literals.Pdf.PDF_URL)){
                    dataMapping.put(contentElement.getName(), contentElement.getContent());
                }else if(contentElement.getName().equalsIgnoreCase(Literals.Pdf.PDF_IMAGE)){
                        if(contentElement.getContent()!= null && !contentElement.getContent().trim().isEmpty()){
                            dataMapping.put(contentElement.getName(),contentElement.getContent());
                        }else{
                            dataMapping.put(Literals.Pdf.PDF_IMAGE,pdfConfig.setIconForUrl(contentFragment.getElement(Literals.Pdf.PDF_URL).getContent()));
                        }
                }else {
                    dataMapping.put(contentElement.getName(), contentElement.getContent());
                }
            }
            dataMapping.put("monthTitle", checkNodeProperty(getParticularsNode(node), JcrConstants.JCR_TITLE));
            Node particulars = node.getParent().getParent().getNode(JcrConstants.JCR_CONTENT);
            dataMapping.put("particularTile", checkNodeProperty(getParticularTile(node), JcrConstants.JCR_TITLE));
            dataMapping.put(Literals.Pdf.PARTICULARS, checkNodeProperty(particulars, JcrConstants.JCR_TITLE));
            Node years = node.getParent().getParent().getParent().getNode(JcrConstants.JCR_CONTENT);
            dataMapping.put("yearsTile", checkNodeProperty(years, JcrConstants.JCR_TITLE));
        }
        return dataMapping;
    }
    @SuppressWarnings("java:S1751")
    private static Integer findYear(Map<String, String> map) {
        for (Map.Entry<String, String> entry : map.entrySet()) {
                return Integer.parseInt(entry.getValue());
        }
        return null;
    }
}