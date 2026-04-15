package com.hdfcbank.pws.core.services.impl;

import com.day.cq.commons.jcr.JcrConstants;
import com.day.cq.commons.jcr.JcrUtil;
import com.google.gson.JsonObject;
import com.hdfcbank.pws.core.config.HDFCMailConfig;
import com.hdfcbank.pws.core.services.CDNCacheClearService;
import com.hdfcbank.pws.core.services.HdfcEmailService;
import com.hdfcbank.pws.core.services.ResourceHelper;
import org.apache.http.HttpResponse;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.mime.MultipartEntityBuilder;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.apache.sling.api.resource.ValueMap;
import org.apache.sling.jcr.resource.api.JcrResourceConstants;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.jcr.Node;
import javax.jcr.Session;
import javax.jcr.Value;
import java.util.*;

@Component(service = CDNCacheClearService.class, immediate = true)
@Designate(ocd = CDNCacheClearServiceImpl.Config.class)
@SuppressWarnings({"CQRules:AEMSRE-889","java:S2221","AEM-2"})
public class CDNCacheClearServiceImpl implements CDNCacheClearService {

    private static final Logger log = LoggerFactory.getLogger(CDNCacheClearServiceImpl.class);

    @Reference
    private ResourceHelper resourceHelper;

    @Reference
    HdfcEmailService hdfcEmailService;

    @Reference
    HDFCMailConfig hdfcMailConfig;

    String cdnApiEndPoint;
    int bachSize;
    String publishedUrlPath;
    String failPublishedUrlPath;
    int count;
    int batchDelayTime;

    @ObjectClassDefinition(name = "HDFC BANK - CDN Cache clear API Configuration", description = "HDFC BANK - CDN Cache clear API Configuration")
    public @interface Config {

        @AttributeDefinition(name = "cdn Api Url", description = "cdn Api Url used by the config", type = AttributeType.STRING)
        public String cdnCacheApiEndPint() default "";

        @AttributeDefinition(name = "Bach Size", description = "CDN cache api bach size set in config", type = AttributeType.STRING)
        public int bachSize() default 3000;

        @AttributeDefinition(name = "cdn Api Url", description = "cdn Api published url store path", type = AttributeType.STRING)
        public String publishedUrlPath() default "/content/dam/hdfcbankpws/in/en/publish-page-data-cdn/published-page-url";

        @AttributeDefinition(name = "cdn Api Url", description = "cdn Api fail published url store path", type = AttributeType.STRING)
        public String failPublishedUrlPath() default "/content/dam/hdfcbankpws/in/en/fail-publish-page-data-cdn/published-page-url";

        @AttributeDefinition(name = "Retry Attempts CDN API", description = "Retry Attempts CDN API", type = AttributeType.INTEGER)
        int getCount() default 2;

        @AttributeDefinition(name = "Between Batch Delay time", description = "60000 ms = 1 minute", type = AttributeType.INTEGER)
        int getBatchDelayTime() default 6000;

    }

    @Activate
    public void activate(Config config) {
        this.cdnApiEndPoint = config.cdnCacheApiEndPint();
        this.bachSize = config.bachSize();
        this.publishedUrlPath = config.publishedUrlPath();
        this.failPublishedUrlPath = config.failPublishedUrlPath();
        this.count = config.getCount();
        this.batchDelayTime = config.getBatchDelayTime();

    }

    //call cdn api
    @Override
    public void getPublishedPageUrl() {
        log.info("CDN JOB START - Published URLs");
        processCdnUrls(publishedUrlPath);
        log.info("CDN JOB END - Published URLs");
    }

    @Override
    public void getFailurePublishedPageUrl() {
        log.info("CDN JOB START - Failed URLs");
        processCdnUrls(failPublishedUrlPath);
        log.info("CDN JOB END - Failed URLs");
    }

    /**
     * Common method to process CDN invalidation URLs
     */
    private void processCdnUrls(String damNodePath) {
        ResourceResolver resourceResolver = null;

        try {
            List<String> paths = new ArrayList<>();
            resourceResolver = resourceHelper.getResourceResolver();

            log.info("Fetching URL node from DAM CDN: {}", damNodePath);
            Resource resource = resourceResolver.getResource(damNodePath);

            if (resource == null) {
                log.info("Resource not found at path : {}", damNodePath);
                return;
            }

            ValueMap valueMap = resource.adaptTo(ValueMap.class);
            if (valueMap == null) {
                log.info("ValueMap is null for resource: {}", damNodePath);
                return;
            }

            String[] values = valueMap.get("urls", String[].class);
            if (values == null || values.length == 0) {
                log.info("No URLs found in node: {}", damNodePath);
                return;
            }

            Collections.addAll(paths, values);

            log.info("Total URLs fetched CDN: {}", paths.size());

            int batchSize = bachSize;
            int batchNumber = 1;
            for (int i = 0; i < paths.size(); i += batchSize) {
                List<String> batch = paths.subList(i, Math.min(i + batchSize, paths.size()));

                log.info("Processing batch {} | Size CDN: {}", batchNumber++, batch.size());
                log.info("Batch URLs CDN: {}", batch);
                log.info("cdn api call for retry");
                callCdnInvalidateApi(batch);

                // Delay of 1 minute between batches (skip for last batch)
                if (i + batchSize < paths.size()) {
                    log.info("Waiting: "+batchDelayTime+ ":minute before next batch...");
                    Thread.sleep(batchDelayTime); // 60000 ms = 1 minute
                }
            }

        } catch (Exception e) {
            log.error("Exception while processing CDN invalidation job for path: {}", damNodePath, e);
        } finally {
            if (resourceResolver != null && resourceResolver.isLive()) {
                resourceResolver.close();
            }
        }
    }
    private void callCdnInvalidateApi(List<String> paths){

        log.info("---------- CDN API CALL START ----------");
        log.info("CDN API URL: {}", cdnApiEndPoint);
        log.info("Paths count in request: {}", paths.size());
        log.info("Paths sent to CDN: {}", paths);


        int attempt = 0;
        boolean success = false;

        String combinedPaths = String.join(",", paths);

        while (attempt < count && !success) {

            attempt++;
            log.info("CDN API Attempt: {}", attempt);

            try (CloseableHttpClient httpClient = HttpClients.createDefault()) {

                HttpPost post = new HttpPost(cdnApiEndPoint);
                post.setHeader("CQ-Action", "Invalidate");

                MultipartEntityBuilder builder = MultipartEntityBuilder.create();
                builder.addTextBody("CQ-Path", combinedPaths, ContentType.TEXT_PLAIN);

                post.setEntity(builder.build());

                HttpResponse response = httpClient.execute(post);

                int statusCode = response.getStatusLine().getStatusCode();
                String responseBody = EntityUtils.toString(response.getEntity());

                log.info("CDN API response status: {}", statusCode);
                log.info("CDN API response body: {}", responseBody);

                if (statusCode == 200) {

                    success = true;
                    log.info("CDN API SUCCESS. Removing processed URLs.");
                    removeProcessedUrlsFromNode(paths);

                } else {
                    log.info("CDN API FAILED on attempt {}", attempt);
                }

            } catch (Exception e) {
                log.error("Exception during CDN API attempt {}", attempt, e);
            }
        }

        // After all retries failed
        if (!success) {

            log.error("CDN API FAILED after {} attempts", count);

            storeFailPageUrlAsNode(paths.toArray(new String[0]));

            if (hdfcMailConfig.getEnabledEvent()) {

                JsonObject emailPayload = new JsonObject();
                emailPayload.addProperty("paths", combinedPaths);

                hdfcEmailService.sendEmail(emailPayload);

                log.info("Failure email sent after {} retry attempts", count);
            }
        }

        log.info("---------- CDN API CALL END ----------");
    }
    @SuppressWarnings({"java:S2629","java:S1075"})
    public void storeFailPageUrlAsNode(String[] pagePaths) {

        log.info("Storing failed URLs in fail-publish-page-data-cdn");
        log.info("Failed URLs count: {}", pagePaths.length);
        log.info("Failed URLs: {}", Arrays.toString(pagePaths));

        ResourceResolver resourceResolver = null;
        Session session = null;

        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            if (session == null) {
                log.info("Session is null. Cannot store failed URLs.");
                return;
            }

            String parentPath = "/content/dam/hdfcbankpws/in/en";
            String folderPath = parentPath + "/fail-publish-page-data-cdn";
            String nodePath = folderPath + "/fail-published-page-url";

            Node folderNode = session.nodeExists(folderPath)
                    ? session.getNode(folderPath)
                    : JcrUtil.createPath(folderPath, JcrResourceConstants.NT_SLING_ORDERED_FOLDER, session);

            Node urlNode = session.nodeExists(nodePath)
                    ? session.getNode(nodePath)
                    : folderNode.addNode("published-page-url", JcrConstants.NT_UNSTRUCTURED);

            Set<String> mergedUrls = new LinkedHashSet<>();

            if (urlNode.hasProperty("urls")) {
                for (Value v : urlNode.getProperty("urls").getValues()) {
                    mergedUrls.add(v.getString());
                }
            }

            Collections.addAll(mergedUrls, pagePaths);

            urlNode.setProperty("urls", mergedUrls.toArray(new String[0]));
            session.save();

            log.info("Failed URLs stored successfully. Total failed URLs now: {}", mergedUrls.size());

        } catch (Exception e) {
            log.error("Exception while storing failed URLs", e);
        }
    }
    @SuppressWarnings({"java:S1075"})
    private void removeProcessedUrlsFromNode(List<String> processedPaths) {

        log.info("Removing processed URLs from main node cdn");
        log.info("Processed URLs count cdn: {}", processedPaths.size());
        log.info("Processed URLs cdn: {}", processedPaths);

        ResourceResolver resourceResolver = null;
        Session session = null;

        try {
            resourceResolver = resourceHelper.getResourceResolver();
            session = resourceResolver.adaptTo(Session.class);

            if (session == null) {
                log.info("Session is null. Cannot remove URLs.");
                return;
            }

            String nodePath = "/content/dam/hdfcbankpws/in/en/publish-page-data-cdn/published-page-url";

            if (!session.nodeExists(nodePath)) {
                log.info("Published page URL node not found.");
                return;
            }

            Node urlNode = session.getNode(nodePath);

            if (!urlNode.hasProperty("urls")) {
                log.info("'urls' property not present. Nothing to remove.");
                return;
            }

            Set<String> remainingUrls = new LinkedHashSet<>();
            for (Value v : urlNode.getProperty("urls").getValues()) {
                remainingUrls.add(v.getString());
            }

            remainingUrls.removeAll(processedPaths);

            if (remainingUrls.isEmpty()) {
                urlNode.getProperty("urls").remove();
                log.info("All URLs processed. 'urls' property removed.");
            } else {
                urlNode.setProperty("urls", remainingUrls.toArray(new String[0]));
                log.info("Remaining URLs after cleanup: {}", remainingUrls.size());
            }

            urlNode.setProperty("lastUpdated", Calendar.getInstance());
            session.save();

            log.info("Processed URLs cleanup completed successfully cdn");

        } catch (Exception e) {
            log.error("Exception while removing processed URLs", e);
        } finally {
            if (session != null && session.isLive()) {
                session.logout();
            }
            if (resourceResolver != null) {
                resourceResolver.close();
            }
        }
    }
}
