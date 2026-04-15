package com.hdfcbank.pws.core.jobs;

import org.apache.sling.event.jobs.Job;
import org.apache.sling.event.jobs.consumer.JobConsumer;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.services.CDNCacheClearService;
@Component(service = JobConsumer.class, immediate = true, property = {
        JobConsumer.PROPERTY_TOPICS + "=" + CDNCacheClearApiJobConsumer.JOB_TOPIC })
public class CDNCacheClearApiJobConsumer implements JobConsumer {

    @Reference
    CDNCacheClearService cdnCacheClearService;
    Logger logger = LoggerFactory.getLogger(this.getClass());
    public static final String JOB_TOPIC = "CDN-Cache-Job-Consumer";
    @Override
    public JobResult process(Job job) {
        logger.info("CDNCacheClearApiJobConsumer is now running....");
        cdnCacheClearService.getPublishedPageUrl();
        logger.info("CDNCacheClearApiJobConsumer is end....");
        return JobResult.OK;
    }
}
