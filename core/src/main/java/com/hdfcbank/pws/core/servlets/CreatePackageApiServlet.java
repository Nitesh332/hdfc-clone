package com.hdfcbank.pws.core.servlets;
import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonParser;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.jackrabbit.vault.fs.api.PathFilterSet;
import org.apache.jackrabbit.vault.fs.config.DefaultWorkspaceFilter;
import org.apache.jackrabbit.vault.packaging.*;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.ServletResolverConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.servlet.Servlet;
import java.io.IOException;
import java.util.Objects;

import static com.hdfcbank.pws.core.servlets.CreatePackageApiServlet.CREATE_PACKAGE_RESOURCE_TYPE;
@Component(service = Servlet.class, property = {
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_GET,
        ServletResolverConstants.SLING_SERVLET_METHODS + "=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes="+CREATE_PACKAGE_RESOURCE_TYPE,
        "sling.servlet.extensions=json"
})
public class CreatePackageApiServlet extends SlingAllMethodsServlet {
    final static String CREATE_PACKAGE_RESOURCE_TYPE = "apps/hdfc/createpackage";

    private final Logger log = LoggerFactory.getLogger(this.getClass());

    @Reference
    ResourceHelper resourceHelper;


    @Override
    protected void doPost(SlingHttpServletRequest request, SlingHttpServletResponse response) throws IOException {
        Session session = null;
        ResourceResolver resourceResolver = null;

        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            String urls = request.getParameter("urls");
            String packageName = request.getParameter("packageName");
            String packageGroup = request.getParameter("packageGroup");
            String packageVersion = request.getParameter("packageVersion");
            JsonArray urlsArray = JsonParser.parseString(urls).getAsJsonArray();
            boolean value= cfPackageReplication(session, urlsArray,packageName,packageGroup,packageVersion);

            if(value) {
                response.getWriter().println("package creating and building done");
            }else {
                response.getWriter().println("Oppes! something went wrong");
            }
        }catch (Exception e){
            log.error("Exception e : ",e.getMessage());
        }finally {
            if(resourceResolver.isLive())
                resourceResolver.close();
            if(session.isLive())
                session.logout();
        }

    }

    public boolean cfPackageReplication(Session session, JsonArray payloadList,String packageName,String packageGroup,String packageVersion) {

        JcrPackageManager packageManager = PackagingService.getPackageManager(session);
        JcrPackage pack = null;
        try {
            //create package
            pack = packageManager.create(packageGroup, packageName,packageVersion);
            JcrPackageDefinition definition = pack.getDefinition();

            //Add filters in package
            DefaultWorkspaceFilter filter = new DefaultWorkspaceFilter();
            String[] CFPayload = new Gson().fromJson(payloadList, String[].class);
            for (String nodePath : CFPayload) {
                PathFilterSet pathFilterSet = new PathFilterSet();
                pathFilterSet.setRoot(nodePath);
                filter.add(pathFilterSet);
            }

            boolean autoSave = true;
            if (Objects.nonNull(definition)) {
                definition.setFilter(filter, autoSave);
            }

        } catch (RepositoryException | RuntimeException | IOException e) {
            log.error("Exception {}", e);
            return false;
        } finally {
            if (Objects.nonNull(pack)) {
                pack.close();
            }
        }
        return true;
    }
}