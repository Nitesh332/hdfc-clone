package com.hdfcbank.pws.core.jobs;

import org.apache.sling.event.jobs.Job;
import org.apache.sling.event.jobs.consumer.JobConsumer;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.hdfcbank.pws.core.services.MoxVedaSchedulerService;
@Component(service = JobConsumer.class, immediate = true, property = {
		JobConsumer.PROPERTY_TOPICS + "=" + ProcessNineAPIJobConsumer.JOB_TOPIC })
public class ProcessNineAPIJobConsumer implements JobConsumer {

	@Reference
	MoxVedaSchedulerService moxVedaSchedulerService;
	Logger logger = LoggerFactory.getLogger(this.getClass());
	public static final String JOB_TOPIC = "Process9-API-Job-Consumer";

	@Override
	public JobResult process(Job job) {
		logger.info("Process9 API Job is now running....");
		moxVedaSchedulerService.setMoxVedaAPIRequestService();
		logger.info("Process9 API Job is end....");
		return JobResult.OK;
	}
}
