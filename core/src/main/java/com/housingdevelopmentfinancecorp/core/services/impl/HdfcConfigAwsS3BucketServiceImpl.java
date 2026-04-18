package com.housingdevelopmentfinancecorp.core.services.impl;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigAwsS3BucketService;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import java.util.HashMap;
import java.util.Map;
@Designate(ocd = HdfcConfigAwsS3BucketServiceImpl.Config.class)
@Component(service = HdfcConfigAwsS3BucketService.class, immediate = true)
public class HdfcConfigAwsS3BucketServiceImpl implements HdfcConfigAwsS3BucketService {

    private Map<String, String> hdfcConfigS3Map = new HashMap<>();
    @Override
    public Map<String, String> getHdfcAwsS3BucketConfig() {
        return hdfcConfigS3Map;
    }
    @ObjectClassDefinition(name = "HDFC AWS S3 Bucket")
    public static @interface Config {
        @AttributeDefinition(name = "Aws S3 accessKey", description = "Change the accessKey here if required")
        public String accessKey() default "";

        @AttributeDefinition(name = "Aws S3 secretKey", description = "Change the secretKey here if required")
        public String secretKey() default "";

        @AttributeDefinition(name = "Aws S3 bucketName", description = "Change the bucketName here if required")
        public String bucketName() default "";

        @AttributeDefinition(name = "Bucket Environment ", description = "Change the Bucket Environment")
        public String environmentalBucket() default "";
    }

    @Activate
    @Modified
    public void activate(HdfcConfigAwsS3BucketServiceImpl.Config config) {
        hdfcConfigS3Map.put("accessKey", config.accessKey());

        hdfcConfigS3Map.put("secretKey", config.secretKey());

        hdfcConfigS3Map.put("bucketName", config.bucketName());

        hdfcConfigS3Map.put("environmentalBucket", config.environmentalBucket());
    }
}
