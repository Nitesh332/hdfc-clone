package com.hdfcbank.pws.core.jobs;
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
import java.util.Collection;
import java.util.Map;

@Component(immediate = true)
@Designate(ocd = CDNCacheClearApiJobService.CDNCacheClearJobConfig.class)
public class CDNCacheClearApiJobService {
    Logger logger = LoggerFactory.getLogger(this.getClass());

    @Reference
    private JobManager jobManager;

    @ObjectClassDefinition(name = "HDFC BANK - CDN Cache clear Job Configuration", description = "HDFC BANK - CDN Cache clear API Job Configuration")
    public @interface CDNCacheClearJobConfig {
        @AttributeDefinition(name = "Enabled", description = "True, if scheduler service is enabled", type = AttributeType.BOOLEAN)
        public boolean enabled() default false;

        @AttributeDefinition(name = "Cron Expression", description = "Cron expression used by the scheduler", type = AttributeType.STRING)
        public String cronExpression() default "";
    }
    @Activate
    @Modified
    public void activate(CDNCacheClearJobConfig config) {
        logger.info("CDNCacheClearApiJobService activate Method Start....");
        stopScheduledJob();
        if (config.enabled()) {
            JobBuilder.ScheduleBuilder scheduleBuilder = jobManager.createJob(CDNCacheClearApiJobConsumer.JOB_TOPIC)
                    .schedule();
            scheduleBuilder.cron(config.cronExpression());
            logger.info("Cron Expression : {}", config.cronExpression());
            if (scheduleBuilder.add() == null) {
                logger.info("CDNCacheClearApiJobService Scheduler Failed.");
            } else {
                logger.info("CDNCacheClearApiJobService Scheduler Added.");
            }
        }
        logger.info("CDNCacheClearApiJobService activate Method End....");
    }

    public void stopScheduledJob() {
        logger.info("stopScheduledJob Method Starting....");
        Collection<ScheduledJobInfo> myJobs = jobManager.getScheduledJobs(CDNCacheClearApiJobConsumer.JOB_TOPIC, 10,
                (Map<String, Object>) null);
        myJobs.forEach(ScheduledJobInfo::unschedule);
        logger.info("stopScheduledJob Method End....");
    }
}
