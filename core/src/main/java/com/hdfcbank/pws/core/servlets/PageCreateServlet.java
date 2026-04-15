package com.hdfcbank.pws.core.servlets;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentFragmentException;
import com.adobe.cq.dam.cfm.FragmentTemplate;

import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.day.cq.wcm.api.WCMException;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.commons.io.IOUtils;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;

import org.apache.sling.api.resource.PersistenceException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;


import javax.jcr.Node;
import javax.jcr.NodeIterator;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import javax.servlet.Servlet;
import javax.servlet.ServletException;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

import static com.hdfcbank.pws.core.utils.GlobalUtil.convertToSmallCase;

@Component(service = Servlet.class, immediate = true, property = {Constants.SERVICE_DESCRIPTION + "=Page Generation Servlet", "sling.servlet.methods=GET", "sling.servlet.methods=POST", "sling.servlet.resourceTypes=apps/hdfc/blogGeneration", "sling.servlet.extensions=json"})
public class PageCreateServlet extends SlingAllMethodsServlet {
    private static final Logger LOG = LoggerFactory.getLogger(PageCreateServlet.class);

    String CONTENT_FRAGMENT_MODEL_PATH = "/conf/hdfcbankpws/settings/dam/cfm/models/blog-details";
    private static String CONTENT_FRAGMENT_PARENT_PATH = "";
    Set<String> assetPaths = new LinkedHashSet<>();

    String hOneTitle = "";
    String pageTemplate="";
    String pagePath="";
    String title="";
    String description="";
    String recommendedURL="";

    @Reference
    private transient ResourceHelper resourceHelper;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response)
            throws ServletException, IOException {
        LOG.info("[PageCreateServlet#doPost] START - Received POST request");

        response.setContentType("application/json");
        PrintWriter writer = response.getWriter();
        String cfPath = request.getParameter("cfPath");
        pagePath = request.getParameter("pagePath");
        pageTemplate=request.getParameter("pageTemplate");

        LOG.debug("[PageCreateServlet#doPost] Request parameters - cfPath: {}, pagePath: {}, pageTemplate: {}", cfPath, pagePath, pageTemplate);

        CONTENT_FRAGMENT_PARENT_PATH = cfPath;
        ResourceResolver resourceResolver = null;
        Session session = null;
        String pageUrl = request.getParameter("pageUrl");
        LOG.debug("[PageCreateServlet#doPost] pageUrl: {}", pageUrl);


        try {
            resourceResolver = resourceHelper.getResourceResolver();
            LOG.debug("[PageCreateServlet#doPost] ResourceResolver obtained successfully");
            session = resourceResolver.adaptTo(Session.class);
            if (session == null) {
                LOG.error("[PageCreateServlet#doPost] Failed to adapt ResourceResolver to Session");
            } else {
                LOG.debug("[PageCreateServlet#doPost] JCR Session obtained successfully");
            }

            QueryManager queryManager = session.getWorkspace().getQueryManager();
            StringBuilder queryBuilder = new StringBuilder();

            queryBuilder.append("SELECT * FROM [nt:file] AS s WHERE ISDESCENDANTNODE(["+pageUrl+"])");
            LOG.debug("[PageCreateServlet#doPost] Executing JCR-SQL2 query: {}", queryBuilder);
            Query query = queryManager.createQuery(queryBuilder.toString(), Query.JCR_SQL2);
            QueryResult queryResult = query.execute();
            NodeIterator nodeIterator = queryResult.getNodes();
            LOG.info("[PageCreateServlet#doPost] Query returned {} node(s)", nodeIterator.getSize());

            int nodeCount = 0;
            while (nodeIterator.hasNext()) {
                nodeCount++;
                assetPaths.clear();
                Node node = nodeIterator.nextNode();
                LOG.debug("[PageCreateServlet#doPost] Processing node {}: {}", nodeCount, node.getPath());
                Resource resource=resourceResolver.getResource(node.getPath());
                if (resource == null) {
                    LOG.error("[PageCreateServlet#doPost] Resource not found for path: {}", node.getPath());
                    continue;
                }
                InputStream inputStream = resource.adaptTo(InputStream.class);
                String htmlContent = IOUtils.toString(inputStream, StandardCharsets.UTF_8);
                LOG.debug("[PageCreateServlet#doPost] HTML content length: {} chars for node: {}", htmlContent, node.getPath());
                Document doc = Jsoup.parse(htmlContent, "UTF-8");
                List<String> tableOfContentsList = extractTableOfContents(doc);
                writer.println(tableOfContentsList);
//            processSummarySection(doc, tableOfContentsList, resourceResolver);
                processHrBlocks(doc, tableOfContentsList, resourceResolver, session);
                title=valueTest(doc,"Page Title:");
                writer.println(title.trim());
                description=valueTest(doc,"Meta Description:") ;
                recommendedURL=valueTest(doc,"Recommended URL:");
                LOG.debug("[PageCreateServlet#doPost] Extracted metadata - title: {}, recommendedURL: {}", title, recommendedURL);
                writer.println("{\"status\":\"success\", \"message\":\"Content fragments created successfully\"}");
                String[] strings = refrenceSet(resourceResolver, pagePath, session);
                LOG.debug("[PageCreateServlet#doPost] Reference set created with {} entries", strings.length);
                writer.println(Arrays.toString(strings));

            }
            LOG.info("[PageCreateServlet#doPost] Finished processing {} node(s)", nodeCount);
        } catch (Exception e) {
            LOG.error("[PageCreateServlet#doPost] Error during page creation - cfPath: {}, pagePath: {}, pageUrl: {}", cfPath, pagePath, pageUrl, e);
            response.setStatus(SlingHttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            writer.println("{\"status\":\"error\", \"message\":\"Service user login failed\"}");
        } finally {
            if (resourceResolver != null) {
                try {
                    if (resourceResolver.hasChanges()) {
                        resourceResolver.commit();
                        LOG.info("[PageCreateServlet#doPost] Changes committed successfully.");
                    } else {
                        LOG.debug("[PageCreateServlet#doPost] No pending changes to commit");
                    }
                } catch (Exception e) {
                    LOG.error("[PageCreateServlet#doPost] Error committing changes", e);
                }
            }
        }
        LOG.info("[PageCreateServlet#doPost] END");
    }

    private List<String> extractTableOfContents(Document doc) {
        LOG.debug("[PageCreateServlet#extractTableOfContents] START");
        List<String> tableOfContentsList = new ArrayList<>();
        Element tocLabelTd = doc.select("td:matches((?i)Table of Contents)").first();
        if (tocLabelTd == null) {
            LOG.debug("[PageCreateServlet#extractTableOfContents] 'Table of Contents' not found, trying 'Section' selector");
            tocLabelTd = doc.select("td:matches((?i)Section)").first();
        }

        if (tocLabelTd != null) {
            LOG.debug("[PageCreateServlet#extractTableOfContents] Found TOC label element using selector: {}", tocLabelTd.text());
            Element tocContentTd = tocLabelTd.nextElementSibling();
            if (tocContentTd != null) {
                for (Element p : tocContentTd.select("p")) {
                    String text = p.text().trim();
                    if (!text.isEmpty()) {
                        tableOfContentsList.add(text);
                    }
                }
            } else {
                LOG.debug("[PageCreateServlet#extractTableOfContents] No sibling content element found for TOC");
            }
        } else {
            LOG.debug("[PageCreateServlet#extractTableOfContents] 'Table of Contents' label not found in document");
        }
        LOG.debug("[PageCreateServlet#extractTableOfContents] END - Extracted {} TOC entries: {}", tableOfContentsList.size(), tableOfContentsList);
        return tableOfContentsList;
    }

    private void processHrBlocks(Document doc, List<String> tableOfContentsList, ResourceResolver resourceResolver, Session session) {
        LOG.info("[PageCreateServlet#processHrBlocks] START - Processing HR blocks");
        Elements hrBlocks = doc.select("hr");
        LOG.debug("[PageCreateServlet#processHrBlocks] Found {} HR elements in document", hrBlocks.size());
        Element h1Element = doc.select("h1").first();
        if (h1Element != null) {
            hOneTitle = h1Element.text();
            LOG.debug("[PageCreateServlet#processHrBlocks] H1 title extracted: {}", hOneTitle);
        } else {
            LOG.error("[PageCreateServlet#processHrBlocks] No H1 element found in document");
        }
        int startIndex = 0;
        for (int i = 0; i < hrBlocks.size() - 1; i++) { // skip last invalid HR
            LOG.debug("[PageCreateServlet#processHrBlocks] Processing HR block {} of {}", i + 1, hrBlocks.size() - 1);
            Element hr = hrBlocks.get(i);
            Element next = hr.nextElementSibling();

            String title = "";
            StringBuilder description = new StringBuilder();
            while (next != null && !next.tagName().equalsIgnoreCase("hr")) {
                if (next.tagName().equalsIgnoreCase("h2") && title.isEmpty()&&!next.text().isEmpty()) {
                    title = next.text();
                    LOG.debug("[PageCreateServlet#processHrBlocks] Found section title (h2): {}", title);
                } else if (
                        (next.tagName().equalsIgnoreCase("p") ||
                                next.tagName().equalsIgnoreCase("span") ||
                                next.tagName().equalsIgnoreCase("h3") ||
                                next.tagName().equalsIgnoreCase("h4")) && !title.isEmpty()
                ) {
                    String txt = next.text().trim();
                    if (!txt.isEmpty()) {
                        description.append(next).append("\n");
                    }
                } else if ((next.tagName().equalsIgnoreCase("ul") || next.tagName().equalsIgnoreCase("ol")) && !title.isEmpty()) {
                    description.append(next).append("\n");
                }
                next = next.nextElementSibling();
            }

            if (!title.isEmpty() || description.length() > 0) {
                final String finalTitle = title;
                boolean isInTOC = tableOfContentsList.stream().anyMatch(item -> item.equalsIgnoreCase(finalTitle.trim()));
                LOG.debug("[PageCreateServlet#processHrBlocks] Block {} - title: '{}', isInTOC: {}, descriptionLength: {}", i + 1, title, isInTOC, description.length());
                createContentFragment(resourceResolver, title, description.toString(), String.valueOf(isInTOC), session);
            } else {
                LOG.debug("[PageCreateServlet#processHrBlocks] Block {} skipped - empty title and description", i + 1);
            }
        }
        LOG.info("[PageCreateServlet#processHrBlocks] END - Processed {} HR blocks", hrBlocks.size() > 0 ? hrBlocks.size() - 1 : 0);

            // Skip "Summary" because it's handled separately
           /* if ("summary".equalsIgnoreCase(title.trim())) {
                continue;
            }*/

        }
    private void createContentFragment(ResourceResolver resourceResolver, String title, String description, String checkboxValue, Session session) {
        LOG.info("[PageCreateServlet#createContentFragment] START - title: '{}', checkboxValue: {}", title, checkboxValue);
        LOG.debug("[PageCreateServlet#createContentFragment] Description length: {}", description != null ? description.length() : 0);
        try {
            Resource modelResource = resourceResolver.getResource(CONTENT_FRAGMENT_MODEL_PATH);
            if (modelResource == null) {
                LOG.error("[PageCreateServlet#createContentFragment] Content Fragment Model not found: {}", CONTENT_FRAGMENT_MODEL_PATH);
                return;
            }
            LOG.debug("[PageCreateServlet#createContentFragment] CF Model resource found at: {}", CONTENT_FRAGMENT_MODEL_PATH);

            FragmentTemplate template = modelResource.adaptTo(FragmentTemplate.class);
            if (template == null) {
                LOG.error("[PageCreateServlet#createContentFragment] Failed to adapt model to FragmentTemplate at: {}", CONTENT_FRAGMENT_MODEL_PATH);
                return;
            }


            String fragmentName = sanitizeFragmentName(title);
            if (fragmentName.isEmpty()) {
                fragmentName = "cf_" + System.currentTimeMillis();
                LOG.debug("[PageCreateServlet#createContentFragment] Empty title - generated fragmentName: {}", fragmentName);
            } else {
                LOG.debug("[PageCreateServlet#createContentFragment] Sanitized fragmentName: {}", fragmentName);
            }
            ContentFragment newFragment = null;
            Resource parentResource = null;


            parentResource = resourceResolver.getResource(CONTENT_FRAGMENT_PARENT_PATH);
            String folderPath = parentResource.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle)) + "/table-content";
            LOG.debug("[PageCreateServlet#createContentFragment] Creating folder path: {}", folderPath);
            createFolderPath(session, folderPath);
            parentResource = resourceResolver.getResource(parentResource.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle)) + "/table-content");
            String fragmentFullPath = parentResource.getPath() + "/" + fragmentName;
            if (!session.itemExists(fragmentFullPath)) {
                LOG.debug("[PageCreateServlet#createContentFragment] Fragment does not exist, creating at: {}", fragmentFullPath);
                newFragment = template.createFragment(parentResource, fragmentName, "");
                newFragment.setTitle(title);
                assetPaths.add(fragmentFullPath);
            } else {
                LOG.debug("[PageCreateServlet#createContentFragment] Fragment already exists at: {}, skipping creation", fragmentFullPath);
            }
            if (title.equalsIgnoreCase("Summary")||title.startsWith("Synopsis")) {
                LOG.debug("[PageCreateServlet#createContentFragment] Processing Summary/Synopsis branch for title: '{}'", title);
                ContentElement titleElement = newFragment.getElement("title");
                if (titleElement != null) {
                    titleElement.setContent("Synopsis:", "");
                }
                ContentElement parentClass = newFragment.getElement("parentClass");
                parentClass.setContent("summary-wrapper lines", "");
                ContentElement contentOnly = newFragment.getElement("layout");
                contentOnly.setContent("contentOnly", "");
                ContentElement backgroundColor=newFragment.getElement("backgroundColor");
                backgroundColor.setContent("#FFF5F5","");
                ContentElement checkboxElement = newFragment.getElement("hideInTableOfContent");
                if (checkboxElement != null) {
                    checkboxElement.setContent("true", "");
                }

            } else {
                LOG.debug("[PageCreateServlet#createContentFragment] Processing standard content branch for title: '{}'", title);
                ContentElement titleElement = newFragment.getElement("title");
                if (titleElement != null) {
                    titleElement.setContent(title, "");
                }
                ContentElement contentOnly = newFragment.getElement("layout");
                contentOnly.setContent("contentOnly", "");
            }

            ContentElement descElement = newFragment.getElement("detailRte");
            String pattern = "https://www\\.google\\.com/url\\?q=";
            if (descElement != null) {
                descElement.setContent(description.replaceAll(pattern,""), "");
                LOG.debug("[PageCreateServlet#createContentFragment] Description RTE element set successfully");
            } else {
                LOG.debug("[PageCreateServlet#createContentFragment] 'detailRte' element not found in fragment");
            }

            resourceResolver.commit();
            LOG.info("[PageCreateServlet#createContentFragment] END - Content Fragment created: '{}' (checkboxValue: {}) at: {}", title, checkboxValue, fragmentFullPath);

        } catch (ContentFragmentException e) {
            LOG.error("[PageCreateServlet#createContentFragment] CF creation failed for title: '{}'", title, e);
        } catch (Exception e) {
            LOG.error("[PageCreateServlet#createContentFragment] Unexpected error creating CF for title: '{}'", title, e);
        }
    }

    private String sanitizeFragmentName(String name) {
        String sanitized = name.replaceAll("[^a-zA-Z0-9\\s-]", "").replaceAll("\\s+", "-");
        LOG.debug("[PageCreateServlet#sanitizeFragmentName] '{}' -> '{}'", name, sanitized);
        return sanitized;
    }

    public String[] refrenceSet(ResourceResolver resourceResolver, String resourcePath, Session session) throws ContentFragmentException, RepositoryException, PersistenceException, WCMException {
        LOG.info("[PageCreateServlet#refrenceSet] START - resourcePath: {}, assetPaths count: {}", resourcePath, assetPaths.size());

        Resource parentResource = resourceResolver.getResource(CONTENT_FRAGMENT_PARENT_PATH);
        LOG.debug("[PageCreateServlet#refrenceSet] Parent resource path: {}", CONTENT_FRAGMENT_PARENT_PATH);
        Resource pageCF = null;
        String[] assetPathsArray = assetPaths.toArray(new String[assetPaths.size()]);
        LOG.debug("[PageCreateServlet#refrenceSet] Asset paths array size: {}", assetPathsArray.length);
        Resource modelResource = resourceResolver.getResource("/conf/hdfcbankpws/settings/dam/cfm/models/blogs");
        if (modelResource == null) {
            LOG.error("[PageCreateServlet#refrenceSet] Blogs CF Model not found at: /conf/hdfcbankpws/settings/dam/cfm/models/blogs");
        }
        FragmentTemplate template = modelResource.adaptTo(FragmentTemplate.class);
        String folderPath = parentResource.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle));
        LOG.debug("[PageCreateServlet#refrenceSet] Creating folder path: {}", folderPath);
        createFolderPath(session, folderPath);
        pageCF = resourceResolver.getResource(parentResource.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle)));
        String pageCFFragmentPath = pageCF.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle));
        if (!session.itemExists(pageCFFragmentPath)) {
            LOG.debug("[PageCreateServlet#refrenceSet] Creating page-level CF at: {}", pageCFFragmentPath);
            ContentFragment newFragment = template.createFragment(pageCF, convertToSmallCase(sanitizeFragmentName(hOneTitle)), "");
            newFragment.setTitle(hOneTitle);
            resourceResolver.commit();
            LOG.debug("[PageCreateServlet#refrenceSet] Page-level CF created and committed");
        } else {
            LOG.debug("[PageCreateServlet#refrenceSet] Page-level CF already exists at: {}", pageCFFragmentPath);
        }
        String masterDataPath = pageCF.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle)) + "/jcr:content/data/master";
        LOG.debug("[PageCreateServlet#refrenceSet] Setting properties on master data node: {}", masterDataPath);
        Resource resource = resourceResolver.getResource(masterDataPath);
        Node node = resource.adaptTo(Node.class);
        node.setProperty("blogFragmentReference", assetPathsArray);
        node.setProperty("headingElement", "h1");
        node.setProperty("title", hOneTitle);
        session.save();
        LOG.debug("[PageCreateServlet#refrenceSet] Master data properties saved - title: {}, references: {}", hOneTitle, assetPathsArray.length);
        PageManager pageManager = resourceResolver.adaptTo(PageManager.class);
        String pageFullPath = resourcePath + convertToSmallCase(sanitizeFragmentName(recommendedURL.trim()));
        if (!session.itemExists(pageFullPath)) {
            LOG.info("[PageCreateServlet#refrenceSet] Creating AEM page at: {} with template: {}", pageFullPath, pageTemplate);
            Page colourFamilyPageObj = pageManager.create(resourcePath, cleanString(convertToSmallCase(sanitizeFragmentName(recommendedURL.trim()))), pageTemplate, cleanString(hOneTitle.trim()), false);
            Node colourDetailPageNode = colourFamilyPageObj.adaptTo(Node.class);
            Node jcrContent = colourDetailPageNode.getNode("jcr:content");
            jcrContent.setProperty("jcr:title", title);
            jcrContent.setProperty("pageTitle", hOneTitle);
            jcrContent.setProperty("reference", pageCF.getPath() + "/" + convertToSmallCase(sanitizeFragmentName(hOneTitle)));
                jcrContent.setProperty("jcr:description",description);
            session.save();
            LOG.info("[PageCreateServlet#refrenceSet] AEM page created successfully at: {}", pageFullPath);
        } else {
            LOG.debug("[PageCreateServlet#refrenceSet] Page already exists at: {}, skipping creation", pageFullPath);
        }
        LOG.info("[PageCreateServlet#refrenceSet] END - Returning {} asset paths", assetPaths.size());
        return assetPaths.toArray(new String[0]);
    }
    public String valueTest(Document document,String value){
        LOG.debug("[PageCreateServlet#valueTest] START - Looking for value: '{}'", value);
        String title;
        Element tocLabelTd = document.select("td:matches("+value+")").first();
        if (tocLabelTd == null) {
            LOG.error("[PageCreateServlet#valueTest] Element not found for selector: 'td:matches({})'", value);
            return "";
        }
        Element tocContentTd = tocLabelTd.nextElementSibling();
        if (tocContentTd == null) {
            LOG.error("[PageCreateServlet#valueTest] No sibling element found for label: '{}'", value);
            return "";
        }
        title=tocContentTd.select("p").text();
        LOG.debug("[PageCreateServlet#valueTest] END - '{}' resolved to: '{}'", value, title);
        return title;
    }
    private void createFolderPath(Session session, String path) throws RepositoryException {
        LOG.debug("[PageCreateServlet#createFolderPath] START - Creating folder path: {}", path);
        String[] nodes = path.split("/");
        Node currentNode = session.getRootNode();

        for (String nodeName : nodes) {
            if (nodeName.isEmpty()) {
                continue; // Skip empty parts (e.g., for leading slashes)
            }
            if (!currentNode.hasNode(nodeName)) {
                LOG.debug("[PageCreateServlet#createFolderPath] Creating new node: '{}' under: '{}'", nodeName, currentNode.getPath());
                currentNode = currentNode.addNode(nodeName, "sling:Folder");
                session.save();
            } else {
                currentNode = currentNode.getNode(nodeName);
            }
        }
        LOG.debug("[PageCreateServlet#createFolderPath] END - Folder path created/verified: {}", path);
    }
    public static int checkValueIsEmpty(String arr,int startIndex) {
        LOG.debug("[PageCreateServlet#checkValueIsEmpty] START - input: '{}', startIndex: {}", arr, startIndex);
        // Find the first non-zero element

        if(!arr.isEmpty()) {
            startIndex++;
            LOG.debug("[PageCreateServlet#checkValueIsEmpty] Non-empty value, incremented startIndex to: {}", startIndex);
        } else {
            LOG.debug("[PageCreateServlet#checkValueIsEmpty] Empty value, startIndex unchanged: {}", startIndex);
        }

       return startIndex;
    }
    public static String cleanString(String str) {
        while (str.startsWith("-")) {
            str = str.substring(1);
        }
        while (str.endsWith("-")) {
            str = str.substring(0, str.length() - 1);
        }
        return str;
    }
}