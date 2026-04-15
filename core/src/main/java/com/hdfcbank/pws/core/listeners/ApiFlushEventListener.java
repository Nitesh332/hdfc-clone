package com.hdfcbank.pws.core.listeners;
import com.day.cq.replication.*;
import com.hdfcbank.pws.core.config.TriggerFlushConfig;
import com.hdfcbank.pws.core.services.ResourceHelper;

import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.StringEntity;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.sling.api.resource.ResourceResolver;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.event.Event;
import org.osgi.service.event.EventConstants;
import org.osgi.service.event.EventHandler;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.impl.client.HttpClients;
import java.io.IOException;

import org.apache.sling.jcr.api.SlingRepository;

import static com.hdfcbank.pws.core.utils.GlobalUtil.formatURL;


@Component(
        service = EventHandler.class,
        immediate = true,
        property = {
                EventConstants.EVENT_TOPIC + "=" + ReplicationAction.EVENT_TOPIC
        }
)
@SuppressWarnings("CQRules:AEMSRE-889")
public class ApiFlushEventListener implements EventHandler {

    private static final Logger logger = LoggerFactory.getLogger(ApiFlushEventListener.class);

    @Reference
    private Replicator replicator;
    @Reference
    TriggerFlushConfig triggerFlushConfig;

    @Reference
    private SlingRepository repository;

    @Reference
    ResourceHelper resourceHelper;

    @Override
    public void handleEvent(Event event) {
        try {
            ReplicationAction action = ReplicationAction.fromEvent(event);

            String pagePath = action.getPath();
            logger.debug("Detected publication of: {}", pagePath);
            logger.debug("trigger flush start");
            triggerFlush(pagePath);
            logger.debug("trigger flush End");
            logger.debug("trigger AEM Cache Warmer start");
            triggerFlush(pagePath);
            logger.debug("trigger AEM Cache Warmer End");

        } catch (RuntimeException e) {
            logger.error("Error in API Flush Listener", e);
        }
    }

    public void triggerFlush(String path) {
        ResourceResolver resolver = null;
        try {
            resolver = resourceHelper.getResourceResolver();

            String publishDomain = triggerFlushConfig.getFlushDomain()+"/dispatcher/invalidate.cache";
            String flushUrl = publishDomain + "/dispatcher/invalidate.cache";

            logger.info("Triggering dispatcher flush for {} via {}", path, flushUrl);

            HttpPost post = new HttpPost(flushUrl);
            post.setHeader("Content-Type", "application/json");

            String body = "{\"path\": \"" + path + "\"}";
            post.setEntity(new StringEntity(body));

            try (CloseableHttpClient client = HttpClients.createDefault()) {
                client.execute(post);
            }

            logger.info("Flush request successfully sent for {}", path);
            triggerWarmRequest(path);
        } catch (IOException|RuntimeException e) {
            logger.error("Error while flushing dispatcher", e);
        } finally {
            if (resolver != null) {
                resolver.close();
            }
        }
    }
    private void triggerWarmRequest(String contentPath) {
        // Construct the full URL. Assumes .html extension.
        String url =triggerFlushConfig.getCacheWarmerDomain() + formatURL(triggerFlushConfig.getRootPath(),contentPath,"") + ".html";

        // Create a separate thread or use a Job to avoid blocking the Event Handler
        new Thread(() -> {
            try (CloseableHttpClient httpClient = HttpClients.createDefault()) {

                // Configure timeout to prevent hanging threads
                RequestConfig config = RequestConfig.custom()
                        .setConnectTimeout(5000)
                        .setSocketTimeout(5000)
                        .build();

                HttpGet request = new HttpGet(url);
                request.setConfig(config);

                // Optional: Add a custom header so your logs know this is a "Warming" request
                request.addHeader("X-AEM-Cache-Warmer", "true");

                try (CloseableHttpResponse response = httpClient.execute(request)) {
                    // We only care that the request was made; we don't need the content.
                    int statusCode = response.getStatusLine().getStatusCode();
                    logger.debug("Warmed {} - Status: {}", url, statusCode);
                    if (statusCode == 200) {
                        logger.info("Successfully warmed cache for {}. Status: 200", url);
                    } else {
                        logger.warn("Failed to warm cache for {}. Status: {}", url, statusCode);
                    }
                }

            } catch (IOException | RuntimeException e) {
                logger.error("Failed to warm cache for {}", url, e);
            }
        }).start();
    }
}