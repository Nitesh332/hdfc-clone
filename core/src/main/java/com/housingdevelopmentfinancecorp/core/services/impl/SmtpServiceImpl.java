package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import java.util.Objects;

import javax.jcr.Node;
import javax.jcr.Property;
import javax.jcr.RepositoryException;
import javax.jcr.Session;
import javax.jcr.Value;

import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import org.apache.sling.api.resource.LoginException;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.SmtpService;

@Component(service = SmtpService.class, immediate = true)

public class SmtpServiceImpl implements SmtpService {


	private Map<String, String> templateMap = new HashMap<>();

	@Reference
	ResourceHelper resourceHelper;
	@Reference
	LoggerServiceHelper loggerServiceHelper;
	@Override
	public void emptyTemplateMap() {
		this.templateMap.clear();
	}

	public String getTemplateString(String handlerName) throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		if (templateMap.containsKey(handlerName)) {
			return templateMap.get(handlerName);
		} else {
			Session session = resourceHelper.getResourceResolver().adaptTo(Session.class);
			Node node = session.getNode(Literals.Query.MAIL_TEMPLATE_ULR);
			Node subNode = node.getNode(handlerName);
			Property p = subNode.getProperty("templateString");
			Value v = p.getValue();
			String templateString = v.getString();
			templateMap.put(handlerName, templateString);
			loggerService.info(Literals.Response.TAMPLATE_STRING+ templateString,true);
			return templateString;
		}
	}

	public String getTemplateStringForHTParekh(String handlerName, String subHandlerName) throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		if (templateMap.containsKey(subHandlerName)) {
			return templateMap.get(subHandlerName);
		} else {
			Session session = resourceHelper.getResourceResolver().adaptTo(Session.class);
			Node node = session.getNode(Literals.Query.MAIL_TEMPLATE_ULR);
			Node subNode = node.getNode(handlerName);
			Property p = subNode.getProperty("templateString2");
			Value v = p.getValue();
			String templateString = v.getString();
			templateMap.put(subHandlerName, templateString);
			loggerService.info(Literals.Response.TAMPLATE_STRING+templateString,true);
			return templateString;
		}
	}

	public String getTemplateStringForCHF(String handlerName,String subHandlerName) throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		if (templateMap.containsKey(subHandlerName)) {
			return templateMap.get(subHandlerName);
		} else {
			Session session = resourceHelper.getResourceResolver().adaptTo(Session.class);
			Node node = session.getNode(Literals.Query.MAIL_TEMPLATE_ULR);
			Node subNode = node.getNode(handlerName);
			Property p = subNode.getProperty("templateString2");
			Value v = p.getValue();
			String templateString = v.getString();
			templateMap.put(subHandlerName, templateString);
			loggerService.info(Literals.Response.TAMPLATE_STRING+ templateString,true);
			return templateString;
		}
	}

	public String getTemplateStringForAcademicDetails(String handlerName,String subHandlerName) throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		if (templateMap.containsKey(subHandlerName)) {
			return templateMap.get(subHandlerName);
		} else {
			Session session = resourceHelper.getResourceResolver().adaptTo(Session.class);
			Node node = session.getNode(Literals.Query.MAIL_TEMPLATE_ULR);
			Node subNode = node.getNode(handlerName);
			Property p = subNode.getProperty("academicString");
			Value v = p.getValue();
			String templateString = v.getString();
			templateMap.put(subHandlerName, templateString);
			loggerService.info(Literals.Response.TAMPLATE_STRING+ templateString,true);
			return templateString;
		}
	}

	public String getTemplateStringForWorkExperienceDetails(String handlerName,String subHandlerName)
			throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		if (templateMap.containsKey(subHandlerName)) {
			return templateMap.get(subHandlerName);
		} else {
			Session session = resourceHelper.getResourceResolver().adaptTo(Session.class);
			Node node = session.getNode(Literals.Query.MAIL_TEMPLATE_ULR);
			Node subNode = node.getNode(handlerName);
			Property p = subNode.getProperty("expString");
			Value v = p.getValue();
			String templateString = v.getString();
			templateMap.put(subHandlerName, templateString);
			loggerService.info(Literals.Response.TAMPLATE_STRING+ templateString,true);
			return templateString;
		}
	}

	@Override
	public String getFinalMessageForApplyNow(JsonObject templateDetailsJson, String handlerName)
			throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		String key;
		String value;
		String templateString = null;
		if (handlerName.equalsIgnoreCase(Literals.Handlers.APPLY_NOW)) {
			templateString = getTemplateStringForAcademicDetails(handlerName,"academic");
		} else if (handlerName.equalsIgnoreCase("")) {
			templateString = getTemplateStringForWorkExperienceDetails(Literals.Handlers.APPLY_NOW,"work-experience");
		} else {
			templateString = getTemplateString(handlerName);
		}
		for (Iterator<String> var3 = templateDetailsJson.keySet().iterator(); var3
				.hasNext(); templateString = templateString.replaceAll("\\{\\{" + key + "\\}\\}", value)) {
			key =  var3.next();
			value = "";
			if (templateDetailsJson.has(key) && Objects.nonNull(templateDetailsJson.get(key).getAsString())) {
				value = templateDetailsJson.get(key).getAsString();
			}
		}
		loggerService.info(Literals.Response.TAMPLATE_STRING+ templateString,true);
		return templateString;
	}

	@Override
	public String getFinalMessage(JsonObject templateDetailsJson, String handlerName)
			throws LoginException, RepositoryException {
		LoggerService loggerService = loggerServiceHelper.createLoggerService(SmtpServiceImpl.class);
		String key;
		String value;
		String templateString = null;
		if (handlerName.equalsIgnoreCase("")) {
			templateString = getTemplateStringForHTParekh(Literals.Handlers.HT_PAREKH_MARG,"parekh-template2");
		} else if (handlerName.equalsIgnoreCase("NonResidential")) {
			templateString = getTemplateStringForCHF(Literals.Handlers.CHF_CONTACT_US,"chf-template2");
		} else {
			templateString = getTemplateString(handlerName);
		}
		for (Iterator<String> var3 = templateDetailsJson.keySet().iterator(); var3
				.hasNext(); templateString = templateString.replaceAll("\\{\\{" + key + "\\}\\}", value)) {
			key = var3.next();
			value = "";
			if (templateDetailsJson.has(key) && Objects.nonNull(templateDetailsJson.get(key).getAsString())) {
				value = templateDetailsJson.get(key).getAsString();
			}
		}
		loggerService.info(Literals.Response.TAMPLATE_STRING+ templateString,true);
		return templateString;
	}
}
