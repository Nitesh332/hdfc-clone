package com.hdfcbank.pws.core.services.impl;
import com.hdfcbank.pws.core.services.DispatcherFlushService;
import org.apache.http.HttpEntity;
import org.apache.http.HttpResponse;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
@Component(service = DispatcherFlushService.class, immediate = true)
@Designate(ocd = DispatcherFlushServiceImpl.Config.class)
public class DispatcherFlushServiceImpl implements DispatcherFlushService {

    private static final Logger log = LoggerFactory.getLogger(DispatcherFlushServiceImpl.class);

    private String dispatcherDomain;

    @ObjectClassDefinition(name = "Dispatcher Flush Service Configuration")
    public @interface Config {

        @AttributeDefinition(
                name = "Dispatcher Domain",
                description = "Base domain used to call dispatcher flush API"
        )
        String dispatcherDomain() default "https://www.hdfcuat.bank.in";
    }
    @Activate
    protected void activate(Config config) {
        this.dispatcherDomain = config.dispatcherDomain();
        log.info("Dispatcher domain configured as: {}", dispatcherDomain);
    }

    @Override
    public String flushApi() {
        log.info("Dispatcher API response start");
        String flushEndpoint = dispatcherDomain + "/dispatcher/invalidate.cache";
        String handlePath = "/sitemap.xml";

        log.info("Dispatcher API Url: {}", flushEndpoint);
        RequestConfig requestConfig = RequestConfig.custom()
                .setConnectTimeout(5000)
                .setConnectionRequestTimeout(5000)
                .setSocketTimeout(10000)
                .build();

        try (CloseableHttpClient httpClient = HttpClients.custom()
                .setDefaultRequestConfig(requestConfig)
                .build()) {

            HttpGet request = new HttpGet(flushEndpoint);

            request.addHeader("CQ-Action", "Activate");
            request.addHeader("CQ-Handle", handlePath);
            request.addHeader("CQ-Path", handlePath);

            HttpResponse response = httpClient.execute(request);
            int statusCode = response.getStatusLine().getStatusCode();

            HttpEntity entity = response.getEntity();
            String responseBody = entity != null ? EntityUtils.toString(entity) : "";

            log.info("Dispatcher response status: {}", statusCode);
            log.info("Dispatcher response body: {}", responseBody);

            EntityUtils.consume(entity);
            if (statusCode >= 200 && statusCode < 300) {
                log.info("Dispatcher cache invalidation SUCCESS for {}", handlePath);
                return null;
            } else {
                log.error("Dispatcher cache invalidation FAILED for {}. Status: {}",
                        handlePath, statusCode);
                return null;
            }

        } catch (Exception e) {
            log.error("Exception while calling Dispatcher Flush API : {0}", e);
            return null;
        }
    }
    public String flushApi1() {
        log.info("Dispatcher API response start");
        try(CloseableHttpClient httpClient = HttpClients.createDefault()) {

            // Convert page path to URL path
            String flushUrl = dispatcherDomain
                    + "/dispatcher/invalidate.cache?path="
                    + dispatcherDomain+"/sitemap.xml";

            HttpGet get = new HttpGet(flushUrl);
            log.info("Dispatcher API Url: {}", flushUrl);
            HttpResponse response = httpClient.execute(get);
            int statusCode = response.getStatusLine().getStatusCode();
            String responseBody = EntityUtils.toString(response.getEntity());

            log.info("Dispatcher API response status: {}", statusCode);
            log.info("Dispatcher API response body: {}", responseBody);
            if (statusCode != 200) {
                log.info("Dispatcher API FAILED. Storing failed URLs.");
            } else {
                log.info("Dispatcher API SUCCESS. Removing processed URLs.");
            }
        } catch (Exception e) {
            log.error("Exception while calling Dispatcher API.:- {0}", e);
        }
        return null;
    }
}