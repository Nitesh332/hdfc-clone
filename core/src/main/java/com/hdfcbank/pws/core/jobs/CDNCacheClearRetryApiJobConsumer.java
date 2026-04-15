package com.hdfcbank.pws.core.jobs;

import com.hdfcbank.pws.core.services.CDNCacheClearService;
import org.apache.sling.event.jobs.Job;
import org.apache.sling.event.jobs.consumer.JobConsumer;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(service = JobConsumer.class, immediate = true, property = {
        JobConsumer.PROPERTY_TOPICS + "=" + CDNCacheClearRetryApiJobConsumer.JOB_TOPIC })
public class CDNCacheClearRetryApiJobConsumer implements JobConsumer {

    @Reference
    CDNCacheClearService cdnCacheClearService;
    Logger logger = LoggerFactory.getLogger(this.getClass());
    public static final String JOB_TOPIC = "CDN-Cache-Retry-Job-Consumer";
    @Override
    public JobResult process(Job job) {
        logger.info("CDN Cache Clear Retry Api Job Consumer is now running....");
        cdnCacheClearService.getFailurePublishedPageUrl();
        logger.info("CDN Cache Clear Retry Api Job Consumer is end....");
        return JobResult.OK;
    }
}
