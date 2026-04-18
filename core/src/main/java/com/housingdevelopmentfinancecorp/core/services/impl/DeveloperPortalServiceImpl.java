package com.housingdevelopmentfinancecorp.core.services.impl;

import com.adobe.granite.keystore.KeyStoreService;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.housingdevelopmentfinancecorp.core.config.DeveloperPortalConfigService;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.http.APIResponse;
import com.housingdevelopmentfinancecorp.core.services.DeveloperPortalService;
import com.housingdevelopmentfinancecorp.core.services.ResourceHelper;
import org.apache.http.Header;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClientBuilder;
import org.apache.http.util.EntityUtils;
import org.apache.sling.api.resource.LoginException;
import org.apache.sling.api.resource.ResourceResolver;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.net.ssl.KeyManagerFactory;
import javax.net.ssl.SSLContext;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.security.*;
import java.security.cert.CertificateException;
import java.security.cert.X509Certificate;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.PKCS8EncodedKeySpec;
import java.util.Base64;
import java.util.Objects;

@Component(service = DeveloperPortalService.class, immediate = true)
public class DeveloperPortalServiceImpl implements DeveloperPortalService {

    private static final Logger LOGGER = LoggerFactory.getLogger(DeveloperPortalServiceImpl.class);

    @Reference
    private KeyStoreService keyStoreService;

    @Reference
    private ResourceHelper resourceHelper;

    @Reference
    private DeveloperPortalConfigService developerPortalConfigService;
    private X509Certificate getCertificate() throws ServiceException {
        ResourceResolver resolver = null;
        try {
            resolver = resourceHelper.getResourceResolver();
            X509Certificate certificate = (X509Certificate) keyStoreService
                    .getKeyStore(resolver, developerPortalConfigService.getUserName())
                    .getCertificate(developerPortalConfigService.getCertificateAlias());

            if (certificate != null) {
                LOGGER.info("Certificate found.");
                return certificate;
            } else {
                LOGGER.warn("Certificate not found for alias: {}", developerPortalConfigService.getCertificateAlias());
                throw new ServiceException("Certificate not found for alias: " + developerPortalConfigService.getCertificateAlias());
            }
        } catch (KeyStoreException | LoginException e) {
            LOGGER.error("Error retrieving certificate: {}", e.getMessage(), e);
            throw new ServiceException("Error retrieving certificate");
        }finally {
            if(resolver.isLive() && Objects.nonNull(resolver)){
                resolver.close();
            }
        }
    }
    private KeyManagerFactory getAEMKeyManagerFactory() throws ServiceException {
        try {
            String privateKeyContent = developerPortalConfigService.getPrivateKey()
                    .replace("-----BEGIN PRIVATE KEY-----", "")
                    .replace("-----END PRIVATE KEY-----", "")
                    .replaceAll("\\s", "")
                    .trim();
            byte[] keyBytes = Base64.getDecoder().decode(privateKeyContent);
            PKCS8EncodedKeySpec keySpec = new PKCS8EncodedKeySpec(keyBytes);
            PrivateKey privateKey = KeyFactory.getInstance("RSA").generatePrivate(keySpec);

            KeyStore keyStore = KeyStore.getInstance(KeyStore.getDefaultType());
            keyStore.load(null, null);
            keyStore.setKeyEntry("alias", privateKey, "".toCharArray(), new java.security.cert.Certificate[]{getCertificate()});

            KeyManagerFactory keyManagerFactory = KeyManagerFactory.getInstance(KeyManagerFactory.getDefaultAlgorithm());
            keyManagerFactory.init(keyStore, "".toCharArray());

            return keyManagerFactory;
        } catch (InvalidKeySpecException | NoSuchAlgorithmException | UnrecoverableKeyException |
                 CertificateException | KeyStoreException | IOException e) {
            LOGGER.error("Error initializing KeyManagerFactory: {}", e.getMessage(), e);
            throw new ServiceException("Failed to initialize KeyManagerFactory");
        }
    }

    @Override
    public String executeAPICall(String request) throws ServiceException {
        try {
            SSLContext sslContext = SSLContext.getInstance("TLS");
            sslContext.init(getAEMKeyManagerFactory().getKeyManagers(), null, null);

            HttpClientBuilder httpClientBuilder = HttpClientBuilder.create();
            httpClientBuilder.setSSLContext(sslContext);
            try (CloseableHttpClient httpClient = httpClientBuilder.build()) {
                HttpPost post = createHttpPost(request);
                try (CloseableHttpResponse response = httpClient.execute(post)) {
                    return handleAPIResponse(response);
                } catch (IOException e) {
                    LOGGER.error("Error executing API call: {}", e.getMessage(), e);
                    throw new ServiceException("Error executing API call");
                }
            }
        } catch (KeyManagementException | NoSuchAlgorithmException | IOException e) {
            LOGGER.error("Error during API call execution: {}", e.getMessage(), e);
            throw new ServiceException("Error during API call execution");
        }
    }

    private HttpPost createHttpPost(String request) throws ServiceException {
        try {
            HttpPost post = new HttpPost(developerPortalConfigService.getApiEndpoint());
            post.addHeader(HdfcHomeLoanConstants.HEADER_CONTENT_TYPE, HdfcHomeLoanConstants.APPLICATION_JSON);
            post.addHeader("Scope", developerPortalConfigService.getApiScope());
            post.addHeader("TransactionId", developerPortalConfigService.getApiTransactionID());
            post.addHeader("apikey", developerPortalConfigService.getApiKey());
            post.addHeader("Cookie", developerPortalConfigService.getApiCookie());
            post.setEntity(new StringEntity(request));
            return post;
        } catch (UnsupportedEncodingException e) {
            throw new ServiceException("HTTP Post request Error");
        }
    }

    private String handleAPIResponse(CloseableHttpResponse closeableHttpResponse) throws ServiceException {
        try {
            int statusCode = closeableHttpResponse.getStatusLine().getStatusCode();
            String result = EntityUtils.toString(closeableHttpResponse.getEntity());
            Header[] respHeaders = closeableHttpResponse.getAllHeaders();
            LOGGER.info("API Response Status Code: {}", statusCode);
            LOGGER.info("Response Headers: {}", (Object) respHeaders);
            LOGGER.info("Response Body: {}", result);
            JsonObject respJson = new JsonParser().parse(result).getAsJsonObject();
            if (statusCode == 200) {
                return  String.valueOf(APIResponse.Builder.builder()
                        .setStatusSuccess()
                        .setStatusCode(statusCode)
                        .setResponse(respJson)
                        .build());
            } else {
                return String.valueOf(APIResponse.Builder.builder()
                        .setStatusFailure()
                        .setStatusCode(statusCode)
                        .setResponse(respJson)
                        .build());
            }
        } catch (IOException e) {
            LOGGER.error("Error handling API response: {}", e.getMessage(), e);
            throw new ServiceException("Error handling API response");
        }
    }
}