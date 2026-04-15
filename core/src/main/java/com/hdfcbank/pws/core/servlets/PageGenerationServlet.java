package com.hdfcbank.pws.core.servlets;


import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;

import com.day.cq.wcm.api.WCMException;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

import com.hdfcbank.pws.core.config.HDFCBankBranchLocatorConfig;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;

import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.servlet.Servlet;
import java.io.IOException;

@Component(service = Servlet.class, immediate = true,
        property = {Constants.SERVICE_DESCRIPTION + "=Page Generation Servlet",
                "sling.servlet.methods=GET", "sling.servlet.methods=POST",
                "sling.servlet.resourceTypes=apps/hdfc/pageGeneration",
                "sling.servlet.extensions=json"})
public class PageGenerationServlet extends SlingAllMethodsServlet {
    @Reference
    transient ResourceHelper resourceHelper;

    @Reference
    transient HDFCBankBranchLocatorConfig hdfcBankBranchLocatorConfig;

    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        Session session = null;
        ResourceResolver resourceResolver = null;
        JsonArray jsonArray = new JsonArray();
        JsonObject jsonResponse = new JsonObject();
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            NodeIterator nodeIterator = queryAssets(session);
            while (nodeIterator.hasNext()) {
                JsonObject jsonObject = new JsonObject();
                Node jcrNode = nodeIterator.nextNode();
                Node node = jcrNode.getParent();
                String pagePath = node.getPath();
                String[] parts = pagePath.split("/");
                // Get the last part, which will be "branch-locator"
                String resultPath = parts[parts.length - 1];
                Node pathNode = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master").adaptTo(Node.class);
                BranchData branchData = new BranchData(pathNode);
                PageManager pageManager = resourceResolver.adaptTo(PageManager.class);

                String result = "";
                if (!resultPath.isEmpty()) {
                    result += convertToSmallCase(resultPath);
                }

                String pageURL = hdfcBankBranchLocatorConfig.getBranchLocatorBaseUrl();
                pageCreate(pageManager, branchData.getState(), pageURL, session, resourceResolver);
                String pagePathValue = pageCreate(pageManager, branchData.city, pageURL + convertToSmallCase(branchData.state) + "/", session, resourceResolver);
                pagePathValue = pagePathValue + "/";
                Node colourDetailPageNode = null;
                if (!session.itemExists(pagePathValue + result)) {
                    jsonObject.addProperty("pagePath", pagePathValue + result);
                    jsonObject.addProperty("pageName", result);
                    Page colourFamilyPageObj = pageManager.create(pagePathValue, result, hdfcBankBranchLocatorConfig.getBranchLocatorDetailTemplate(), branchData.getCity(), true);
                    colourDetailPageNode = colourFamilyPageObj.adaptTo(Node.class);
                    if (!branchData.getIfscValue().isEmpty() && !branchData.getIfscValue().equalsIgnoreCase("NA")) {
                        pageIFSCCreate(pageManager, colourDetailPageNode.getPath() + "/", session, resourceResolver, branchData.getBranchName(), branchData.getCity(), branchData.getBranchLatitude(), branchData.getBranchLongitude(), node.getPath());
                    }
                } else {
                    colourDetailPageNode = resourceResolver.getResource(pagePathValue+ result).adaptTo(Node.class);
                }
                jsonObject.addProperty("Page Name",branchData.getBranchName());
                if (colourDetailPageNode != null) {
                    Node jcrContent = colourDetailPageNode.getNode("jcr:content");
                    jcrContent.setProperty("jcr:title", branchData.getBranchName());
                    jcrContent.setProperty("branchCity", branchData.getCityValue());
                    jcrContent.setProperty("branchState", branchData.getStateValue());
                    jcrContent.setProperty("branchLatitude", branchData.getBranchLatitude());
                    jcrContent.setProperty("branchLocation", branchData.getBranchName());
                    jcrContent.setProperty("branchLongitude", branchData.getBranchLongitude());
                    jcrContent.setProperty("branchDetailURL", colourDetailPageNode.getPath());
                    if (!branchData.getIfscValue().isEmpty() && !branchData.getIfscValue().equalsIgnoreCase("NA")) {
                        jcrContent.setProperty("branchDetailIFSCURL", colourDetailPageNode.getPath() + "/ifsc-code.html");
                    }else {
                        jcrContent.setProperty("branchDetailIFSCURL", "");
                    }
                    jcrContent.setProperty("branchType", branchData.getTypeValue());
                    session.save();
                    Node detailCardNode = jcrContent.getNode("root").getNode("container").getNode("container_copy").getNode("box_container").getNode("container").getNode("detailcard");
                    detailCardNode.setProperty("branchLocatorCfPath", node.getPath());
                    session.save();
                    Node contactdetailcardNode = jcrContent.getNode("root").getNode("container").getNode("container_copy").getNode("box_container").getNode("container").getNode("contactdetailcard");
                    contactdetailcardNode.setProperty("branchLocatorCfPath", node.getPath());
                    session.save();
                    pathNode.setProperty("pagePath", colourDetailPageNode.getPath() + ".html");
                    session.save();
                }

                session.save();
                String[] myArray = new String[1];
                myArray[0] = colourDetailPageNode.getPath();
                jsonArray.add(jsonObject);
            }
            jsonResponse.addProperty("response", "All Branch Locator Pages Created.");
            response.getWriter().println(jsonResponse);
        } catch (RuntimeException | RepositoryException | WCMException e) {
            response.getWriter().println(e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
    }

    private NodeIterator queryAssets(Session session) throws RepositoryException {
        QueryManager queryManager = session.getWorkspace().getQueryManager();
        String queryString = "SELECT * FROM [dam:AssetContent] AS s WHERE ISDESCENDANTNODE([" + hdfcBankBranchLocatorConfig.getCFBaseUrl() + "])";
        Query query = queryManager.createQuery(queryString, Query.JCR_SQL2);
        return query.execute().getNodes();
    }

    public static String convertToSmallCase(String input) {
        StringBuilder titleCase = new StringBuilder();
        input = input.replaceAll("[^a-zA-Z0-9]", " ").trim();
        for (char c : input.toCharArray()) {
            if (Character.isSpaceChar(c) || c == ' ') {
                if (c == ' ') {
                    titleCase.append('-');
                }
            } else {
                c = Character.toLowerCase(c);
            }
            if (c != ' ') {
                titleCase.append(c);
            }
        }

        return titleCase.toString().replaceAll("-+", "-");
    }

    public  String pageIFSCCreate(PageManager pageManager, String parentPath, Session session, ResourceResolver resourceResolver, String branchName, String city, String branchLatitude, String branchLongitude, String cfPath) throws WCMException, RepositoryException {
        String pagePathName = "ifsc-code";
        Node colourDetailPageNode = null;
        if (!session.itemExists(parentPath + pagePathName)) {
            Page colourFamilyPageObj = pageManager.create(parentPath, "ifsc-code", hdfcBankBranchLocatorConfig.getIFSCBranchLocatorTemplate(), "ifsc-code", true);
            colourDetailPageNode = colourFamilyPageObj.adaptTo(Node.class);

        } else {
            Resource resource = resourceResolver.resolve(parentPath + pagePathName);
            colourDetailPageNode = resource.adaptTo(Node.class);
        }
        if (colourDetailPageNode != null) {
            Node jcrContent = colourDetailPageNode.getNode("jcr:content");
            jcrContent.setProperty("jcr:title", "ifsc-code");
            jcrContent.setProperty("branchCity", city);
            jcrContent.setProperty("branchLatitude", branchLatitude);
            jcrContent.setProperty("branchLocation", branchName);
            jcrContent.setProperty("branchLongitude", branchLongitude);
            jcrContent.setProperty("branchDetailURL", colourDetailPageNode.getParent().getPath() + ".html");
            jcrContent.setProperty("branchDetailIFSCURL", colourDetailPageNode.getPath() + ".html");
            Node branchifsccard = jcrContent.getNode("root").getNode("container").getNode("container_219827664_").getNode("box_container").getNode("container").getNode("branchifsccard");
            branchifsccard.setProperty("branchLocatorCfPath", cfPath);
            session.save();
        }
        return colourDetailPageNode.getPath();
    }

    public  String pageCreate(PageManager pageManager, String pageName, String parentPath, Session session, ResourceResolver resourceResolver) throws WCMException, RepositoryException {
        String pagePathName = convertToSmallCase(pageName);
        if (!session.itemExists(parentPath + pagePathName)) {
            Page colourFamilyPageObj = pageManager.create(parentPath, pagePathName, hdfcBankBranchLocatorConfig.getEmptyPageTemplate(), pageName, true);
            Node colourDetailPageNode = colourFamilyPageObj.adaptTo(Node.class);
            Node jcrContent = colourDetailPageNode.getNode("jcr:content");
            jcrContent.setProperty("excludePage",true);
            session.save();
            return colourDetailPageNode.getPath();
        } else {
            Resource resource = resourceResolver.resolve(parentPath + pagePathName);
            return resource.getPath();
        }
    }

    private static class BranchData {
        private final String city;
        private final String cityValue;
        private final String state;
        private final String stateValue;
        private final String ifscValue;
        private final String branchName;
        private final String branchLatitude;
        private final String branchLongitude;
        private final String type;
        private final String typeValue;

        public BranchData(Node pathNode) throws RepositoryException {
            this.city = getProperty(pathNode, "city").toLowerCase().replaceAll("_+", " ");
            this.cityValue = getProperty(pathNode, "city").replaceAll("_+", " ");
            this.state = getProperty(pathNode, "geographicalState").toLowerCase().replaceAll("_+", " ");
            this.stateValue = getProperty(pathNode, "geographicalState").replaceAll("_+", " ");
            this.ifscValue = getProperty(pathNode, "ifsc");
            this.branchName = getProperty(pathNode, "branchName").replaceAll("_+", " ");
            this.branchLatitude = getProperty(pathNode, "latitude");
            this.branchLongitude = getProperty(pathNode, "longitude");
            this.type = getProperty(pathNode, "type").toLowerCase().replaceAll("_+", " ");
            this.typeValue = getProperty(pathNode, "type").replaceAll("_+", " ");
        }

        private String getProperty(Node node, String propertyName) throws RepositoryException {
            if (node.hasProperty(propertyName)) {
                return node.getProperty(propertyName).getString();
            }
            return "";
        }

        public String getCity() {
            return city;
        }

        public String getCityValue() {
            return cityValue;
        }

        public String getState() {
            return state;
        }

        public String getStateValue() {
            return stateValue;
        }

        public String getIfscValue() {
            return ifscValue;
        }

        public String getBranchName() {
            return branchName;
        }

        public String getBranchLatitude() {
            return branchLatitude;
        }

        public String getBranchLongitude() {
            return branchLongitude;
        }

        public String getType() {
            return type;
        }

        public String getTypeValue() {
            return typeValue;
        }
    }
}