package com.housingdevelopmentfinancecorp.core.models;

import javax.annotation.PostConstruct;

import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.Default;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.RequestAttribute;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.housingdevelopmentfinancecorp.core.services.HdfcHomeLoanLoggerService;

@Model(adaptables = SlingHttpServletRequest.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ServerScriptModel {
	private Logger logger = LoggerFactory.getLogger(this.getClass());

	@OSGiService
	HdfcHomeLoanLoggerService hdfcHomeLoanLoggerService;

	@RequestAttribute
	@Default(values = "")
	private String script;

	public String getScript() {
		return script;
	}

	@PostConstruct
	public void init() {

		logger.debug(" ServerScriptModel activate Method Start :");
		logger.debug("ServerScriptModel: replaceStr - {}", script);
		try {
			Document doc = Jsoup.parse(script);
			Elements scripts = doc.select("script[src]");
			for (Element scriptdata : scripts) {
				script = scriptdata.attr("src");
			}
		} catch (RuntimeException e) {
			hdfcHomeLoanLoggerService.loggerException(e);
		}
		logger.debug("ServerScriptModelactivate Method Ends :");
	}
}
