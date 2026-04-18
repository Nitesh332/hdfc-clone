package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.Calendar;
import java.util.Locale;
import java.util.Optional;

import javax.jcr.Node;
import javax.jcr.RepositoryException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.sitemap.SitemapException;
import org.apache.sling.sitemap.builder.Sitemap;
import org.apache.sling.sitemap.builder.Url;
import org.apache.sling.sitemap.spi.common.SitemapLinkExternalizer;
import org.apache.sling.sitemap.spi.generator.ResourceTreeSitemapGenerator;
import org.apache.sling.sitemap.spi.generator.SitemapGenerator;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.component.propertytypes.ServiceRanking;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.adobe.aem.wcm.seo.sitemap.PageTreeSitemapGenerator;
import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.wcm.api.Page;
import com.drew.lang.annotations.NotNull;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigService;
import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;

@Component(service = SitemapGenerator.class)
@ServiceRanking(20)
public class HdfcSitemapGenerator extends ResourceTreeSitemapGenerator {

	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@Reference
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@Reference
	private SitemapLinkExternalizer externalizer;

	@Reference
	private PageTreeSitemapGenerator defaultGenerator;

	@Reference
	private HdfcConfigService hdfcConfigService;

	@Override
	protected void addResource(String s, Sitemap sitemap, Resource resource) throws SitemapException {

		logger.debug("HdfcSitemapGenerator - addResource method starts:");
		try {
			final Page page = resource.adaptTo(Page.class);
			final String location = this.externalizer.externalize(resource) + ".html";
			Url url;

			if (location.equals("/content/housingdevelopmentfinancecorp/in/en.html")) {
				url = sitemap.addUrl(hdfcConfigService.getHdfcConfig().get("siteMapDomain").replace("com/", "com"));
			} else {
				url = sitemap.addUrl(hdfcConfigService.getHdfcConfig().get("siteMapDomain")
						+ location.replace("/content/housingdevelopmentfinancecorp/in/en/", "").replace(".html", ""));
			}

			final Calendar lastmod = Optional.ofNullable(page.getLastModified())
					.orElse(page.getContentResource().getValueMap().get(JcrConstants.JCR_CREATED, Calendar.class));
			Node node = resource.getChild(JcrConstants.JCR_CONTENT).adaptTo(Node.class);
			if (lastmod != null && node.hasProperty("freq")) {
				String freq = node.getProperty("freq").getString();
				url.setChangeFrequency(Url.ChangeFrequency.valueOf(freq.toUpperCase(Locale.ROOT)));
			}

			if (lastmod != null) {
				url.setLastModified(lastmod.toInstant());
				url.setChangeFrequency(Url.ChangeFrequency.DAILY);
			}
		} catch (RuntimeException| RepositoryException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
		logger.debug("HdfcSitemapGenerator - addResource method ends:");
	}

	@Override
	protected final boolean shouldInclude(@NotNull Resource resource) {
		return super.shouldInclude(resource)
				&& Optional.ofNullable(resource.adaptTo(Page.class)).map(this::shouldInclude).orElse(Boolean.FALSE);
	}

	private boolean shouldInclude(Page page) {
		// add additional conditions to stop including some pages
		return defaultGenerator.isPublished(page) && !defaultGenerator.isNoIndex(page)
				&& !defaultGenerator.isRedirect(page) && !defaultGenerator.isProtected(page);
	}
}
