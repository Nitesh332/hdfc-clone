package com.housingdevelopmentfinancecorp.core.services.impl;

import com.adobe.cq.dam.cfm.ContentElement;
import com.adobe.cq.dam.cfm.ContentFragment;
import com.adobe.cq.dam.cfm.ContentVariation;
import com.day.cq.commons.jcr.JcrConstants;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.HdfcUtility;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.config.DBEncryptDecryptConfigService;

import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.exceptions.ValidationException;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;
import com.housingdevelopmentfinancecorp.core.services.LoggerService;
import com.housingdevelopmentfinancecorp.core.services.LoggerServiceHelper;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import com.housingdevelopmentfinancecorp.core.services.ValidateRequestService;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.framework.Bundle;
import org.osgi.framework.BundleContext;
import org.osgi.framework.FrameworkUtil;
import org.osgi.framework.ServiceReference;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.*;
import javax.jcr.query.Query;
import javax.jcr.query.QueryManager;
import javax.jcr.query.QueryResult;
import java.util.*;
import java.util.regex.Pattern;
@Designate(ocd = ValidateRequestServiceImpl.Config.class)
@Component(service = ValidateRequestService.class, immediate = true)
public class ValidateRequestServiceImpl implements ValidateRequestService {

    private static final Logger LOGGER = LoggerFactory.getLogger(ValidateRequestServiceImpl.class);
    @Reference
    ResourceHelper resourceHelper;

    @Reference
    LoggerServiceHelper loggerServiceHelper;

    @ObjectClassDefinition(name = "HDFC Request Validate Configuration", description = "Content Fragment Configurations")
    public @interface Config {
        @AttributeDefinition(name = "Form Configs CF Root Path", description = "Form Configs CF Root Path")
        String formCfsPath();
        @AttributeDefinition(name = "API Configs CF Root Path", description = "API Configs CF Root Path")
        String cfPath();
    }

    private String formCfsPath;
    private String cfPath;

    private Map<String, Map<String, Map<String, String>>> apiFieldsMap;
    private Map<String, Map<String, Map<String, String>>> apiDBFieldsMap;
    private Map<String ,Map<String,String>> formsCFData;
    @Activate
    @Modified
    public void activate(Config config) {
        try {
            this.formCfsPath = config.formCfsPath();
            this.cfPath = config.cfPath();
            formsCFData = fetchFormsCFData();
            LOGGER.info("API Fields Map --> {}", apiFieldsMap);
        } catch (ServiceException e) {
            LOGGER.error("ServiceException in activate method : {}",HdfcUtility.writeException(e));
        }catch (Exception e){
            LOGGER.error("Exception in activate method : {}",HdfcUtility.writeException(e));
            throw e;
        }

    }


    @Override
    public boolean getValidateRequest(JsonObject requestJson) throws  ValidationException {
        String formName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.SmtpConstants.FORM_NAME)).getAsString();
        LOGGER.debug("Form Name to be validated--> {}", formName);
        Map<String,String> cfAPIDate = formsCFData.get(formName);
        LOGGER.debug("Form configs map against the form name {}--> {}", formName, cfAPIDate);
        if(Objects.isNull(cfAPIDate) || cfAPIDate.size() < 1) {
            throw new ValidationException("Form configs are not intialized for the form");
        }
        Map<String, Map<String, Map<String, String>>> apiMap = this.getApiFieldsMap();
        Map<String, Map<String, String>> fieldsApiMap = apiMap.get(cfAPIDate.getOrDefault(Literals.CommonApiConstantFE.API_NAME, Literals.EMPTY_STRING));
        LOGGER.debug("API configs map against the form name {}--> {}", formName, apiMap);
        String formKeysStr = cfAPIDate.getOrDefault(Literals.RequestValidateServiceImpl.FORM_KEYS, Literals.EMPTY_STRING);
        if(formKeysStr.isEmpty()) {
            throw new ValidationException("Form keys can not be empty against the form "+formName);
        }
        String[] formKeys =  formKeysStr.substring(1,  cfAPIDate.get(Literals.RequestValidateServiceImpl.FORM_KEYS).length() - 1).split(", ");

        Set<String> reqKeys = requestJson.deepCopy().keySet();
        Set<String> requestValidationKey =requestJson.deepCopy().keySet();

        String optionalKeysStr = cfAPIDate.getOrDefault("optionalKeys", Literals.EMPTY_STRING);
        LOGGER.debug("Optional keys in the form {}--> {}",formName, optionalKeysStr);
        if(!optionalKeysStr.isEmpty()) {
            String[] optionalKeys = optionalKeysStr.substring(1,  cfAPIDate.get("optionalKeys").length() - 1).split(", ");
            LOGGER.debug("Optional in key  --> {}",optionalKeys);
            for (String valuedata : optionalKeys) {
                if (valuedata.contains("=")) {
                    String[] words = valuedata.split("=");
                    if (words.length == 2) {
                        if(!requestJson.has(words[0])) {
                            requestJson.addProperty(words[0], words[1]);
                        }else{
                           requestValidationKey.remove(words[0]);
                        }
                    }else {
                        LOGGER.debug("Invalid Optional key or value missing  --> {}",valuedata);
                        throw new ValidationException("Invalid Optional key or value missing" + valuedata, -1);
                    }
                } else {
                    LOGGER.debug("Invalid Optional key or value missing  --> {}",valuedata);
                    throw new ValidationException("Invalid Optional" + valuedata, -1);
                }
            }
        }
        if (formKeys.length != requestValidationKey.size()) {
            throw new ValidationException("Request not match with Expected Request");
        }
        for (String valueData : formKeys) {
            Map<String, String> finalApiFieldsMap = fieldsApiMap.get(valueData);
            LOGGER.debug("API field configs map against the form name {} and field name {}--> {}", formName, valueData, finalApiFieldsMap);
            String keyName= finalApiFieldsMap.get(Literals.RequestValidateServiceImpl.KEY_NAME);
            LOGGER.debug("Key name of the API field against the form key {} in form {}--> {}", valueData, keyName, finalApiFieldsMap);
            if(!reqKeys.contains(keyName)) {
                throw new ValidationException("Request not match with Content Fragment");
            }
            String requestValue = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(keyName)).getAsString();
            if (finalApiFieldsMap.getOrDefault(Literals.RequestValidateServiceImpl.IS_REQUIRED, Literals.EMPTY_STRING).equalsIgnoreCase("true")&&requestValue.isEmpty()) {
                throw new ValidationException("Invalid " + valueData, -1);
            }

            String regexVal = finalApiFieldsMap.getOrDefault("regex", Literals.EMPTY_STRING);
            LOGGER.info("Regex in map --> {} | Bytes --> {}", regexVal,  regexVal.getBytes());
            if (!requestValue.isEmpty()&&finalApiFieldsMap.get(Literals.RequestValidateServiceImpl.IS_REGEX).equalsIgnoreCase("true") && !Pattern.matches(regexVal, requestValue)) {
                throw new ValidationException("Invalid " + valueData, -1);
            }
        }
        String hiddenKeysStr = cfAPIDate.getOrDefault("hiddenKeys", Literals.EMPTY_STRING);
        LOGGER.debug("Hidden keys in the form {}--> {}",formName, hiddenKeysStr);
        if(!hiddenKeysStr.isEmpty()) {
            String[] hiddenKeys = hiddenKeysStr.substring(1,  cfAPIDate.get("hiddenKeys").length() - 1).split(", ");
            LOGGER.debug("Hidden in key  --> {}",hiddenKeys);
            for (String valuedata : hiddenKeys) {
                if (valuedata.contains("=")) {
                    String[] words = valuedata.split("=");
                    if (words.length == 2) {
                        if(!requestJson.has(words[0])) {
                            requestJson.addProperty(words[0], words[1]);
                        }
                    }else {
                        LOGGER.debug("Invalid HiddenKeys key or value missing  --> {}",valuedata);
                        throw new ValidationException("Invalid HiddenKeys key or value missing" + valuedata, -1);
                    }
                } else {
                    LOGGER.debug("Invalid HiddenKeys key or value missing  --> {}",valuedata);
                    throw new ValidationException("Invalid HiddenKeys" + valuedata, -1);
                }
            }
        }

        return true;
    }

    @Override
    public Map<String, Map<String, Map<String, String>>> getAPIRequest() {
        Map<String, Map<String, Map<String, String>>> apiMap = new HashMap<>();
        Map<String, Map<String, Map<String, String>>> apiDBMap = new HashMap<>();
        ResourceResolver resourceResolver;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            String contentFragmentPath =cfPath;
            LOGGER.debug("GetAPIRequest CF Path --> {}",cfPath);
            if(!contentFragmentPath.isEmpty()) {
                ArrayList<String> apiList = new ArrayList<>();
                apiList.add(contentFragmentPath);
                Node node = resourceResolver.getResource(contentFragmentPath).adaptTo(Node.class);
                NodeIterator iterator = node.getNodes();
                while (iterator.hasNext()) {
                    Node node1 = iterator.nextNode();
                    if (!node1.getName().equalsIgnoreCase(JcrConstants.JCR_CONTENT)) {
                        LOGGER.debug("ContentFragment Name --> {} : Path {}",node1.getName(),node1.getPath());
                        for (String contentPath : apiList) {
                            Resource resource = resourceResolver.getResource(node1.getPath());
                            ContentFragment cfm = resource.adaptTo(ContentFragment.class);
                            LOGGER.debug("ContentFragment Resource --> {}",cfm);
                            if(Objects.nonNull(cfm)){
                                Iterator<ContentElement> itr = cfm.getElements();
                                HashMap<String, Map<String, String>> finalApiFieldsMap = new HashMap<>();
                                HashMap<String, Map<String, String>> stringMapHashMap = new HashMap<>();
                                while (itr.hasNext()) {
                                    ContentElement variationDef = itr.next();
                                    String propKey = variationDef.getName();
                                    Iterator<ContentVariation> contentVariationIterator = variationDef.getVariations();
                                    while (contentVariationIterator.hasNext()) {
                                        ContentVariation contentVariation = contentVariationIterator.next();
                                        String fieldKey = contentVariation.getName();
                                        String propVal = contentVariation.getContent();
                                        if (stringMapHashMap.containsKey(fieldKey)) {
                                            Map<String, String> propMap = stringMapHashMap.get(fieldKey);
                                            propMap.put(propKey, propVal);
                                            stringMapHashMap.put(fieldKey, propMap);
                                        } else {
                                            Map<String, String> propMap = new HashMap<>();
                                            propMap.put(propKey, propVal);
                                            stringMapHashMap.put(fieldKey, propMap);
                                        }
                                    }
                                }
                                stringMapHashMap.forEach((key, value) -> finalApiFieldsMap.put(value.get("keyName"), value));
                                apiDBMap.put(node1.getPath(), finalApiFieldsMap);
                                apiMap.put(node1.getPath(), stringMapHashMap);
                            }
                        }

                    }
                }
            }

        } catch (LoginException | RepositoryException e) {
            LOGGER.error("getAPIRequest map excetion - > {}",e);
            return Collections.emptyMap();
        }
        this.apiFieldsMap = apiMap;
        LOGGER.debug("GetAPIRequest API Field Response --> {}",apiFieldsMap);
        this.apiDBFieldsMap = apiDBMap;
        LOGGER.debug("GetAPIRequest Response --> {}",apiDBFieldsMap);
        return apiMap;

    }
    @Override
    public Map<String,  Map<String,String>> fetchFormsCFData() throws ServiceException {
        Map<String, Map<String,String>> allFormConfigsMap = new HashMap<>();
        ResourceResolver resourceResolver;
        Session session;
        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);
            QueryManager queryManager = session.getWorkspace().getQueryManager();
            StringBuilder queryStringBuilder = new StringBuilder();
            String formPath=formCfsPath;
            LOGGER.debug("FetchFormsCFData CF Form Path --> {}",formPath);
            if(!formPath.isEmpty()) {
                queryStringBuilder.append("SELECT * FROM [dam:Asset] AS s WHERE ISDESCENDANTNODE([" + formPath + "])");
                LOGGER.debug("FetchFormsCFData CF Query --> {}", queryStringBuilder);
                Query query = queryManager.createQuery(queryStringBuilder.toString(), Query.JCR_SQL2);
                QueryResult queryResult = query.execute();
                NodeIterator nodeIterator = queryResult.getNodes();
                while (nodeIterator.hasNext()) {
                    Map<String, String> formConfigMap = new HashMap<>();
                    Node node = nodeIterator.nextNode();
                    Node nodeData = resourceResolver.getResource(node.getPath() + "/jcr:content/data/master").adaptTo(Node.class);
                    if (nodeData.hasProperty(Literals.CommonApiConstantFE.API_NAME)) {
                        String apiName = nodeData.getProperty(Literals.CommonApiConstantFE.API_NAME).getString();
                        LOGGER.debug("FetchFormsCFData CF ApiName --> {}", apiName);
                        formConfigMap.put(Literals.CommonApiConstantFE.API_NAME, apiName);
                    }
                    if (nodeData.hasProperty(Literals.RequestValidateServiceImpl.FORM_KEYS)) {
                        Value[] secondaryMenuValue = nodeData.getProperty(Literals.RequestValidateServiceImpl.FORM_KEYS)
                                .getValues();
                        List<String> secondaryMenuList = new ArrayList<>();
                        for (int i = 0; i < secondaryMenuValue.length; i++) {
                            secondaryMenuList.add(secondaryMenuValue[i].getString());
                        }
                        formConfigMap.put(Literals.RequestValidateServiceImpl.FORM_KEYS, secondaryMenuList.toString());
                    }

                    if (nodeData.hasProperty(Literals.RequestValidateServiceImpl.HIDDEN_KEYS)) {
                        Value[] secondaryMenuValue = nodeData.getProperty(Literals.RequestValidateServiceImpl.HIDDEN_KEYS)
                                .getValues();
                        List<String> secondaryMenuList = new ArrayList<>();
                        for (int i = 0; i < secondaryMenuValue.length; i++) {
                            secondaryMenuList.add(secondaryMenuValue[i].getString());
                        }
                        formConfigMap.put(Literals.RequestValidateServiceImpl.HIDDEN_KEYS, secondaryMenuList.toString());
                    }
                    if (nodeData.hasProperty(Literals.RequestValidateServiceImpl.OPTIONAL_KEYS)) {
                        Value[] optionalKeysStr = nodeData.getProperty(Literals.RequestValidateServiceImpl.OPTIONAL_KEYS)
                                .getValues();
                        List<String> optionalKeysStrList = new ArrayList<>();
                        for (int i = 0; i < optionalKeysStr.length; i++) {
                            optionalKeysStrList.add(optionalKeysStr[i].getString());
                        }
                        formConfigMap.put(Literals.RequestValidateServiceImpl.OPTIONAL_KEYS,optionalKeysStrList.toString());
                    }
                    if (nodeData.hasProperty(Literals.CommonApiConstantBE.FORM_NAME)) {
                        String formName = nodeData.getProperty(Literals.CommonApiConstantBE.FORM_NAME).getString();
                        LOGGER.debug("FetchFormsCFData CF formName --> {}", formName);
                        allFormConfigsMap.put(formName, formConfigMap);
                    }
                }
            }
        } catch (LoginException |RepositoryException e) {
            LOGGER.error("getAPIRequest map excetion - > {}",e);
            throw new ServiceException(HdfcUtility.writeException(e), 0);
        }
        LOGGER.debug("FetchFormsCFData CF Response --> {}",allFormConfigsMap);
        this.formsCFData = allFormConfigsMap;
        return  allFormConfigsMap;
    }

    @Override
    public JsonObject generateDBDataJson(JsonObject requestJson) throws  ValidationException {
        LoggerService loggerService = loggerServiceHelper.createLoggerService(ValidateRequestServiceImpl.class);
        JsonObject responseJson=new JsonObject();
        String formName = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(Literals.CommonApiConstantBE.FORM_NAME)).getAsString();
        LOGGER.debug("GenerateDBDataJson Form Name --> {}",formName);
        if(!formName.isEmpty()) {
            Map<String, String> cfAPIDate = formsCFData.get(formName);
            String apiName = cfAPIDate.get("apiName");
            LOGGER.debug("GenerateDBDataJson API Name --> {}", apiName);
            Map<String, Map<String, String>> stringMapMap = this.getApiDBFieldsMap().get(apiName);
            Set<String> reqKeys = requestJson.keySet();
            for (String valuedata : requestJson.keySet()) {
                Map<String, String> finalApiFieldsMap = stringMapMap.get(valuedata);
                String keyName = finalApiFieldsMap.get(Literals.RequestValidateServiceImpl.KEY_NAME);
                LOGGER.debug("GenerateDBDataJson CF keyName  --> {}", keyName);
                String dbName = finalApiFieldsMap.get(Literals.RequestValidateServiceImpl.DB_NAME);
                LOGGER.debug("GenerateDBDataJson CF dbName  --> {}", dbName);
                Bundle bundle = FrameworkUtil.getBundle(this.getClass());
                BundleContext bundleContext = bundle.getBundleContext();
                ServiceReference serviceReference = bundleContext.getServiceReference(DBEncryptDecryptConfigService.class);
                DBEncryptDecryptConfigService dbEncryptDecryptConfigService1 = (DBEncryptDecryptConfigService) bundleContext.getService(serviceReference);
                String encProvider = dbEncryptDecryptConfigService1.getEncDecryptProvider();

                ServiceReference serviceReference1 = bundleContext.getServiceReference(EncrypDecryptServiceProviderFactory.class);
                EncrypDecryptServiceProviderFactory encrypDecryptService = (EncrypDecryptServiceProviderFactory) bundleContext.getService(serviceReference1);
                EncrypDecryptService serviceProvider = encrypDecryptService.getEncryptDecryptServiceProvider(encProvider);

                if (!reqKeys.contains(keyName)) {
                    throw new ValidationException("Request not match with Content Fragment");
                }
                String requestValue = JsonUtility.getIfJsonPrimitive.apply(requestJson.get(keyName)).getAsString();
                loggerService.debug("GenerateDBDataJson CF Request Value --> {}"+ requestValue,true);
                if (finalApiFieldsMap.get(Literals.RequestValidateServiceImpl.IS_ENCRYPT).equalsIgnoreCase("true") && !requestValue.isEmpty()) {
                    requestValue = serviceProvider.encryptData(requestValue);
                }

                if (!dbName.isEmpty()) {
                    responseJson.addProperty(dbName, requestValue);
                }
            }
        }
        LOGGER.debug("GenerateDBDataJson Response  --> {}",responseJson);
        return responseJson;
    }

    public Map<String, Map<String, Map<String, String>>> getApiFieldsMap() {
        if(Objects.isNull(this.apiFieldsMap)){
            this.getAPIRequest();
        }
        return this.apiFieldsMap;
    }

    public Map<String, Map<String, Map<String, String>>> getApiDBFieldsMap() {
        if(Objects.isNull(this.apiDBFieldsMap)){
            this.getAPIRequest();
        }
        return this.apiDBFieldsMap;
    }
}