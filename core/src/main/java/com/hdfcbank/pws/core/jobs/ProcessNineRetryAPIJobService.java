package com.hdfcbank.pws.core.jobs;

import java.util.Collection;
import java.util.Map;

import org.apache.sling.event.jobs.JobBuilder;
import org.apache.sling.event.jobs.JobManager;
import org.apache.sling.event.jobs.ScheduledJobInfo;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.component.annotations.Reference;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(immediate = true)
@Designate(ocd = ProcessNineRetryAPIJobService.ProcessNineJobConfig.class)
public class ProcessNineRetryAPIJobService {
	@Reference
	private JobManager jobManager;

	Logger logger = LoggerFactory.getLogger(this.getClass());

	@ObjectClassDefinition(name = "HDFC BANK - Process9 Retry API Job Configuration", description = "HDFC BANK - Process9 Retry API Job Configuration")
	public @interface ProcessNineJobConfig {
		@AttributeDefinition(name = "Enabled", description = "True, if scheduler service is enabled", type = AttributeType.BOOLEAN)
		public boolean enabled() default false;

		@AttributeDefinition(name = "Cron Expression", description = "Cron expression used by the scheduler", type = AttributeType.STRING)
		public String cronExpression() default "0 5 * ? * * *";
	}

	@Activate
	@Modified
	public void activate(ProcessNineRetryAPIJobService.ProcessNineJobConfig config) {
		logger.info("ProcessNineRetryAPIJobService activate Method Start....");
		stopScheduledJob();
		if (config.enabled()) {
			JobBuilder.ScheduleBuilder scheduleBuilder = jobManager.createJob(ProcessNineRetryAPIJobConsumer.JOB_TOPIC)
					.schedule();
			scheduleBuilder.cron(config.cronExpression());
			logger.info("Cron Expresion : {}", config.cronExpression());
			if (scheduleBuilder.add() == null) {
				logger.info("ProcessNineRetryAPIJobService Scheduler Failed.");
			} else {
				logger.info("ProcessNineRetryAPIJobService Scheduler Added.");
			}
		}
		logger.info("ProcessNineRetryAPIJobService activate Method End....");
	}

	public void stopScheduledJob() {
		logger.info("stopScheduledJob Method String....");
		Collection<ScheduledJobInfo> myJobs = jobManager.getScheduledJobs(ProcessNineRetryAPIJobConsumer.JOB_TOPIC, 10,
				(Map<String, Object>) null);
		myJobs.forEach(ScheduledJobInfo::unschedule);
		logger.info("stopScheduledJob Method End....");
	}
}
