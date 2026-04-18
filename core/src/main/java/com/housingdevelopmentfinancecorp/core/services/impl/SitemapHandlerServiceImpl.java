package com.housingdevelopmentfinancecorp.core.services.impl;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Objects;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;

import com.day.cq.wcm.api.NameConstants;
import com.day.crx.JcrConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.day.cq.wcm.api.Page;
import com.day.cq.wcm.api.PageManager;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.SitemapHandlerService;

@Component(service = SitemapHandlerService.class, immediate = true)
public class SitemapHandlerServiceImpl implements SitemapHandlerService {

    Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    ResourceHelper resourceHelper;

    @Override
    public StringBuilder getXMLData(SlingHttpServletRequest request, String pdpNodePath, String domainName) {

        ResourceResolver resourceResolver = request.getResourceResolver();
        PageManager pageManager = resourceResolver.adaptTo(PageManager.class);
        Page pdpCurrentPage = pageManager.getPage(HdfcHomeLoanConstants.BASEURL);

        String language = pdpNodePath.replace("/content/housingdevelopmentfinancecorp/in/en/", "");
        StringBuilder xmlStringBuilder = new StringBuilder();
        xmlStringBuilder.append("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">");

        getPdpPageUrls(pdpCurrentPage, xmlStringBuilder, domainName, pdpNodePath, language);

        xmlStringBuilder.append("</urlset>");

        return xmlStringBuilder;
    }

    @Override
    public void getPdpPageUrls(Page pdpCurrentPage, StringBuilder xmlStringBuffer, String domainName,
                               String pdpNodePath, String language) {
        SimpleDateFormat sfd = new SimpleDateFormat("yyyy-MM-dd");
        if (Objects.nonNull(pdpCurrentPage)) {

            Session session = null;
            ResourceResolver resourceResolver = null;

            try {
                resourceResolver = resourceHelper.getResourceResolver();
                session = resourceResolver.adaptTo(Session.class);
                String datePage = "";
                Calendar calendar = session.getNode(pdpCurrentPage.getContentResource().getPath())
                        .getProperty(NameConstants.PN_PAGE_LAST_MOD).getDate();
                datePage = sfd.format(calendar.getTime());

				QueryManager queryManager = session.getWorkspace().getQueryManager();
				StringBuilder queryStringBuilder = new StringBuilder();
				queryStringBuilder.append(
						"SELECT * FROM [cq:Page] AS s WHERE ISDESCENDANTNODE([" + pdpCurrentPage.getPath() + "])");
				Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
				QueryResult queryResult = query.execute();
				NodeIterator nodeIterator = queryResult.getNodes();
				if (!language.equals("english")) {
					xmlStringBuffer.append(Literals.Response.URL_LOC + domainName + "/" + language + pdpCurrentPage.getPath()
							.replace(pdpNodePath, "").replace(HdfcHomeLoanConstants.BASEURL, "") + "/" + Literals.Response.LOC);
				} else {
					xmlStringBuffer.append(Literals.Response.URL_LOC+ domainName + pdpCurrentPage.getPath().replace(pdpNodePath, "")
							.replace(HdfcHomeLoanConstants.BASEURL, "") + "/" + Literals.Response.LOC);
				}
				xmlStringBuffer.append("<lastmod>" + datePage + "</lastmod>");
				xmlStringBuffer.append("<changefreq>" + "daily" + "</changefreq>");
				xmlStringBuffer.append("</url>");
				while (nodeIterator.hasNext()) {
					Node node = nodeIterator.nextNode();
					String pagePath = node.getPath();
					if (node.hasNode(JcrConstants.JCR_CONTENT)) {
						Node contentNode = node.getNode(JcrConstants.JCR_CONTENT);
						String date = "";
						calendar = contentNode.getProperty(HdfcHomeLoanConstants.CQ_LASTMODIFED).getDate();
						if (calendar != null) {
							date = sfd.format(calendar.getTime());
						}

						if (contentNode.hasProperty("excludesitemap")
								&& contentNode.getProperty("excludesitemap").getString().equalsIgnoreCase("true")) {
							continue;
						}
						if (!language.equals("english")) {
							if (contentNode.hasProperty("disablelanguagesitemap") && contentNode
									.getProperty("disablelanguagesitemap").getString().equalsIgnoreCase("true")) {
								continue;
							}
							xmlStringBuffer.append(Literals.Response.URL_LOC + domainName + "/" + language
									+ pagePath.replace(pdpNodePath, "").replace(HdfcHomeLoanConstants.BASEURL, "")
									+ Literals.Response.LOC);
						} else {
							xmlStringBuffer.append(Literals.Response.URL_LOC + domainName
									+ pagePath.replace(pdpNodePath, "").replace(HdfcHomeLoanConstants.BASEURL, "")
									+ Literals.Response.LOC);
						}
						xmlStringBuffer.append("<lastmod>" + date + "</lastmod>");
						xmlStringBuffer.append("<changefreq>" + "daily" + "</changefreq>");
						xmlStringBuffer.append("</url>");
					}
				}
			} catch (RuntimeException | LoginException |RepositoryException e) {
				logger.error("getPdpPageUrls Error :{} ", e.getMessage());
			}
		}
	}
}
