package com.housingdevelopmentfinancecorp.core.services.impl;
import com.amazonaws.auth.AWSCredentials;
import com.amazonaws.auth.AWSStaticCredentialsProvider;
import com.amazonaws.auth.BasicAWSCredentials;
import com.amazonaws.regions.Regions;
import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.AmazonS3ClientBuilder;
import com.amazonaws.services.s3.model.ObjectMetadata;
import com.amazonaws.services.s3.model.PutObjectRequest;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigAwsS3BucketService;
import com.housingdevelopmentfinancecorp.core.services.OperationsOnAmazonS3Service;
import org.apache.commons.codec.binary.Base64;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.net.URL;

@Component(service = OperationsOnAmazonS3Service.class, immediate = true)
public class OperationsOnAmazonS3ServiceImpl implements OperationsOnAmazonS3Service {
    private Logger logger = LoggerFactory.getLogger(this.getClass());
    @Reference
    HdfcConfigAwsS3BucketService hdfcConfigAwsS3BucketService;
    @Override
    public JsonObject storePdfInS3Bucket(String fileName, String base64Data, String fromName, int refNumber) {
        JsonObject response=new JsonObject();
        try {

            byte[] pdfBytes = Base64.decodeBase64(base64Data);
            InputStream inputStream = new ByteArrayInputStream(pdfBytes);
            Regions region = Regions.AP_SOUTH_1;
            String accessKey = hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("accessKey");
            String secretKey = hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("secretKey");
            AWSCredentials credentials = new BasicAWSCredentials(accessKey, secretKey);
            AmazonS3 s3Client = AmazonS3ClientBuilder.standard().withCredentials(new AWSStaticCredentialsProvider(credentials)).withRegion(region).build();
            String bucketName = hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("bucketName");
            String folderKey = refNumber+"_"+fileName;

            String folderName="";
            if(fileName.contains("test")){
                folderName="hdfc/test/"+fromName;
            }else{
                folderName="hdfc/"+hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("environmentalBucket") +"/"+fromName;
            }
            // Upload PDF to S3
            ObjectMetadata metadata = new ObjectMetadata();
            metadata.setContentType("application/pdf");
            metadata.setContentLength(pdfBytes.length);
            PutObjectRequest request = new PutObjectRequest(bucketName, folderName + "/" + folderKey, inputStream,metadata);
            request.setMetadata(metadata);
            s3Client.putObject(request);
            String s3fileKey=folderName + "/" + folderKey;
            URL objectUrl = s3Client.getUrl(bucketName, s3fileKey);
            String filePathInS3 = objectUrl.toString();
            if(!filePathInS3.isEmpty()) {
                response.addProperty("pdfFileUrl", s3fileKey);
            }
            logger.debug("filePath :{}",s3fileKey);
        }catch (RuntimeException e){
            StringWriter stringWriter = new StringWriter();
            PrintWriter printWriter = new PrintWriter(stringWriter);
            e.printStackTrace(printWriter);
            logger.error("exception :{}",stringWriter);
        }
        return response;
    }
}
