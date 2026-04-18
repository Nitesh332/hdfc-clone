package com.housingdevelopmentfinancecorp.core.servlets;


import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.replication.ReplicationActionType;
import com.day.cq.replication.Replicator;
import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;

import com.day.cq.wcm.api.WCMException;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.services.ReplicationService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;

import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import javax.jcr.*;
import javax.jcr.lock.LockException;
import javax.jcr.nodetype.ConstraintViolationException;
import javax.jcr.nodetype.NoSuchNodeTypeException;
import javax.jcr.query.InvalidQueryException;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import javax.jcr.version.VersionException;
import javax.servlet.Servlet;
import java.io.IOException;
import java.util.*;

@Component(service = Servlet.class, immediate = true,
        property = {Constants.SERVICE_DESCRIPTION + "=Page Generation Servlet",
                "sling.servlet.methods=GET", "sling.servlet.methods=POST",
                "sling.servlet.resourceTypes=apps/hdfc/pageGeneration",
                "sling.servlet.extensions=json"})
public class PageGenerationServlet extends SlingAllMethodsServlet {

    @Reference
    transient ResourceHelper resourceHelper;
    @Reference
    ReplicationService replicationService;
    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        Session session = null;
        ResourceResolver resourceResolver = null;
        try {
           // String pageURL =request.getParameter("rootPath");
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            QueryManager queryManager = session.getWorkspace().getQueryManager();
            StringBuilder queryStringBuilder = new StringBuilder();
            queryStringBuilder.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([/content/dam/housingdevelopmentfinancecorp/content-fragments/branch-locator])");
            Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
            QueryResult queryResult = query.execute();
            NodeIterator nodeIterator = queryResult.getNodes();
            JsonArray jsonArray=new JsonArray();
            JsonObject jsonResponse=new JsonObject();
            while (nodeIterator.hasNext()) {
                JsonObject jsonObject=new JsonObject();
                Node node = nodeIterator.nextNode();
                String pagePath = node.getPath();
                String[] parts = pagePath.split("/");
                // Get the last part, which will be "branch-locator"
                String resultPath = parts[parts.length - 1];
                Node pathNode = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master").adaptTo(Node.class);
                String city = "";

                PageManager pageManager = resourceResolver.adaptTo(PageManager.class);
                if (pathNode.hasProperty("City")) {
                    city = pathNode.getProperty("City").getString().toLowerCase();
                }
                String state = "";
                if (pathNode.hasProperty("State")) {
                    state = pathNode.getProperty("State").getString().toLowerCase();
                }
                String pincode = "";
                if (pathNode.hasProperty("Pincode")) {
                    pincode = pathNode.getProperty("Pincode").getString().toLowerCase();
                }
                String result = "";
                if (!resultPath.isEmpty()) {
                    result += convertToSmallCase(resultPath.replaceAll("[^a-zA-Z0-9]", " "));
                }
                if (!state.isEmpty()) {
                    if (!result.isEmpty()) {
                        result += "-"; // Add hyphen between non-empty values
                    }
                    result += convertToSmallCase(state.replaceAll("[^a-zA-Z0-9]", " "));
                }
                if (!pincode.isEmpty()) {
                    if (!result.isEmpty()) {
                        result += "-"; // Add hyphen between non-empty values
                    }
                    result += convertToSmallCase(pincode.replaceAll("[^a-zA-Z0-9]", ""));
                }
                result=result.replace("---","-").replace("--","-").replace("----","-");
                if (!session.itemExists("/content/housingdevelopmentfinancecorp/in/en/branch-locator/hdfc-bank-home-loan-branch-" + result)) {
                    jsonObject.addProperty("pagePath","/content/housingdevelopmentfinancecorp/in/en/branch-locator/hdfc-bank-home-loan-branch-" + result);
                    jsonObject.addProperty("pageName",result);
                    Page colourFamilyPageObj = pageManager.create("/content/housingdevelopmentfinancecorp/in/en/branch-locator", "hdfc-bank-home-loan-branch-" + result,"/conf/housingdevelopmentfinancecorp/settings/wcm/templates/branch-locator-template", city, true);
                    Node colourDetailPageNode = colourFamilyPageObj.adaptTo(Node.class);
                    if (colourDetailPageNode != null) {
                        Node jcrContent = colourDetailPageNode.getNode("jcr:content");
                        jcrContent.setProperty("jcr:title", "HDFC Home Loan Branch in "+convertToTitleCase(resultPath)+", "+convertToTitleCase(state)+" - Address & Contact Details");
                        jcrContent.setProperty("jcr:description","Visit the HDFC Home Loan Branch in "+convertToTitleCase(resultPath)+", "+convertToTitleCase(state) +" - Get address, contact number, business hours, and loan assistance information for your home loan needs.");
                        session.save();
                        Node path = jcrContent.getNode("root").getNode("container").getNode("container").getNode("banner_card");
                        path.setProperty("cfRootPath", pagePath);
                        session.save();
                        Node stateNode=jcrContent.getNode("root").getNode("container").getNode("container_1817777523").getNode("container_1250171899").getNode("branchlocatortitle");
                        stateNode.setProperty("state",convertToTitleCase(state));
                        stateNode.setProperty("city",convertToTitleCase(resultPath));
                        session.save();
                        Node branchBreadcrumb= jcrContent.getNode("root").getNode("container").getNode("container_2023298369").getNode("branch_breadcrumb");
                        branchBreadcrumb.setProperty("cfRootPath",pagePath);
                        session.save();
                        Node aboutUs=jcrContent.getNode("root").getNode("container").getNode("container_1970796131_11620040").getNode("about_us_card");
                        aboutUs.setProperty("state",state);
                        aboutUs.setProperty("city",city);
                        session.save();
                        Node branchinfoCard=jcrContent.getNode("root").getNode("container").getNode("container_1718979245_2023371468").getNode("branchinfo_card");
                        branchinfoCard.setProperty("cfRootPath",pagePath);
                        session.save();

                    }
                    pathNode.setProperty("pagePath",colourDetailPageNode.getPath()+".html");
                    session.save();
                    resourceResolver.commit();
                    String[] myArray = new String[1];
                    myArray[0]=colourDetailPageNode.getPath();
                    replicationService.replicatePageContent(myArray);
                }else {
                    Node colourDetailPageNode = resourceResolver.getResource("/content/housingdevelopmentfinancecorp/in/en/branch-locator/hdfc-bank-home-loan-branch-" + result).adaptTo(Node.class);
                    if (colourDetailPageNode != null) {
                        Node jcrContent = colourDetailPageNode.getNode("jcr:content");
                        jcrContent.setProperty("jcr:title", "HDFC Home Loan Branch in "+convertToTitleCase(resultPath)+","+convertToTitleCase(state)+" - Address & Contact Details");
                        jcrContent.setProperty("jcr:description","Visit the HDFC Home Loan Branch in "+convertToTitleCase(resultPath)+","+convertToTitleCase(state)+" - Get address, contact number, business hours, and loan assistance information for your home loan needs.");
                        session.save();
                        Node path = jcrContent.getNode("root").getNode("container").getNode("container").getNode("banner_card");
                        path.setProperty("cfRootPath", pagePath);
                        session.save();
                        Node stateNode=jcrContent.getNode("root").getNode("container").getNode("container_1817777523").getNode("container_1250171899").getNode("branchlocatortitle");
                        stateNode.setProperty("state",convertToTitleCase(state));
                        stateNode.setProperty("city",convertToTitleCase(resultPath));
                        session.save();
                        Node branchBreadcrumb= jcrContent.getNode("root").getNode("container").getNode("container_2023298369").getNode("branch_breadcrumb");
                        branchBreadcrumb.setProperty("cfRootPath",pagePath);
                        session.save();
                        Node aboutUs=jcrContent.getNode("root").getNode("container").getNode("container_1970796131_11620040").getNode("about_us_card");
                        aboutUs.setProperty("state",state);
                        aboutUs.setProperty("city",city);
                        session.save();
                        Node branchinfoCard=jcrContent.getNode("root").getNode("container").getNode("container_1718979245_2023371468").getNode("branchinfo_card");
                        branchinfoCard.setProperty("cfRootPath",pagePath);
                        session.save();
                    }
                    pathNode.setProperty("pagePath",colourDetailPageNode.getPath()+".html");
                    session.save();
                    String[] myArray = new String[1];
                    myArray[0]=colourDetailPageNode.getPath();
                    replicationService.replicatePageContent(myArray);
                }
                jsonArray.add(jsonObject);
            }
            jsonResponse.addProperty("response","All Branch Locator Pages Created.");
             response.getWriter().println(jsonResponse);
        } catch (RuntimeException|LoginException|RepositoryException|WCMException e) {
            throw new RuntimeException(e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
            if (session != null && session.isLive()) {
                session.logout();
            }
        }
    }

    public static String convertToSmallCase(String input) {
        StringBuilder titleCase = new StringBuilder();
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

        return titleCase.toString();
    }
    public static String convertToTitleCase(String input) {
        StringBuilder titleCase = new StringBuilder();
        boolean nextTitleCase = true;

        for (char c : input.toCharArray()) {
            if (Character.isSpaceChar(c) || c == '-') {
                if (c == '-') {
                    titleCase.append(' ');
                }

                nextTitleCase = true;
            } else if (nextTitleCase) {
                c = Character.toTitleCase(c);
                nextTitleCase = false;
            } else {
                c = Character.toLowerCase(c);
            }
            if (c != '-') {
                titleCase.append(c);
            }
        }

        return titleCase.toString();
    }
}