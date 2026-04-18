package com.housingdevelopmentfinancecorp.core.servlets;
import com.amazonaws.AmazonServiceException;
import com.amazonaws.auth.AWSCredentials;
import com.amazonaws.auth.AWSStaticCredentialsProvider;
import com.amazonaws.auth.BasicAWSCredentials;
import com.amazonaws.regions.Regions;
import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.AmazonS3ClientBuilder;
import com.amazonaws.services.s3.model.S3Object;
import com.amazonaws.services.s3.model.S3ObjectInputStream;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.commons.JsonUtility;
import com.housingdevelopmentfinancecorp.core.constants.DBConstants;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerServiceFactory;
import com.housingdevelopmentfinancecorp.core.models.DatabaseServiceModel;
import com.housingdevelopmentfinancecorp.core.services.HdfcConfigAwsS3BucketService;
import jdk.nashorn.internal.runtime.Context;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.api.servlets.HttpConstants;
import org.apache.sling.api.servlets.SlingAllMethodsServlet;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import javax.servlet.Servlet;
import java.io.*;
import java.util.HashMap;
import java.util.Map;


@Component(service = Servlet.class, property = {
        "sling.servlet.methods=" + HttpConstants.METHOD_GET,
        "sling.servlet.methods=" + HttpConstants.METHOD_POST,
        "sling.servlet.resourceTypes=" + "/apps/data/bucket",
        "sling.servlet.extensions=" + "json"})
public class DownloadPdfServlet extends SlingAllMethodsServlet {

    private transient final Logger log = LoggerFactory.getLogger(this.getClass());
    @Reference
    private transient APIHandlerServiceFactory apiHandlerServiceFactory;
    @Reference
    transient HdfcConfigAwsS3BucketService hdfcConfigAwsS3BucketService;

    @Override
    protected void doGet(SlingHttpServletRequest request, SlingHttpServletResponse response)  {
        log.debug("DownloadPdfServlet method is start ");
        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition", "attachment; filename=downloaded.pdf");
        log.debug("DownloadPdfServlet method is start ");

        try {
            String refno = request.getParameter("refno");
            String formName=request.getParameter("formName");
            formName=getFormName(formName);
            String query = "SELECT AWS_S3_URL,FILE_NAME FROM "+formName+" WHERE REF_ID ='" + refno + "';";
            log.debug("record query -->{}", query);
            JsonObject dbRequest = DatabaseServiceModel.Builder.builder().setIdentifier(DBConstants.DBIdentifiers.OTP_INFO)
                    .setQuery(query).setOperationType(DBConstants.OperationType.SELECT).build();
            log.debug("Send DownloadPdf DB Request -->{}"+ dbRequest,true);
            dbRequest.addProperty(HdfcHomeLoanConstants.API_NAME, Literals.Handlers.AWS_LAMBDA_API);
            APIHandlerService apiHandlerService = apiHandlerServiceFactory
                    .getAPIHandlerServiceProvider(Literals.Handlers.AWS_LAMBDA_API);
            log.debug("Send DownloadPdf DB Request -->{}"+dbRequest,true);
            String dbResp = apiHandlerService.executeCall(dbRequest);
            log.debug("Send DownloadPdf DB Response -->{}", dbResp);
            JsonObject dbReqObj = JsonUtility.parseAsJsonObject.apply(dbResp).getAsJsonObject();
            log.debug("Send DownloadPdf Read Response  -->{}", dbReqObj);
            JsonObject responseJson = JsonUtility.getIfJsonObject.apply(dbReqObj.get(Literals.HTTPConstants.RESPONSE_JSON))
                    .getAsJsonObject();
            log.debug("Send DownloadPdf Read ResponseJson  -->{}", responseJson);
            String operationStatus = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.OPERATION_STATUS))
                    .getAsString();
            log.debug("Send DownloadPdf get Operation Status  -->{}", operationStatus);
            if (operationStatus.equalsIgnoreCase("FAILURE")) {
                log.error(JsonUtility.getIfJsonPrimitive.apply(dbReqObj.get(DBConstants.ERROR_MESSAGE)).getAsString());
                throw new ServiceException("PDF API failed", -1);
            }
            String resultStr = JsonUtility.getIfJsonPrimitive.apply(responseJson.get(DBConstants.RESULT)).getAsString();
            JsonArray result = JsonUtility.parseAsJsonArray.apply(resultStr).getAsJsonArray();
            String bucketName =hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("bucketName");
            String objectKey =result.get(0).getAsJsonObject().get("AWS_S3_URL").getAsString();

            String accessKey = hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("accessKey");
            String secretKey = hdfcConfigAwsS3BucketService.getHdfcAwsS3BucketConfig().get("secretKey");
            Regions region = Regions.AP_SOUTH_1;

            AWSCredentials credentials = new BasicAWSCredentials(accessKey, secretKey);
            AmazonS3 s3Client = AmazonS3ClientBuilder.standard().withCredentials(new AWSStaticCredentialsProvider(credentials)).withRegion(region).build();


            S3Object o = s3Client.getObject(bucketName, objectKey);
            log.debug(" BucketName ={}", bucketName );
            log.debug("filekey ={}", objectKey);
            S3ObjectInputStream s3is = o.getObjectContent();
            String headerValue="";
            if(result.get(0).getAsJsonObject().has("FILE_NAME")) {
                headerValue = String.format("attachment; filename=\"%s\"",result.get(0).getAsJsonObject().get("FILE_NAME").getAsString());
            }
            response.setHeader("Content-disposition",headerValue);
            OutputStream os = response.getOutputStream();

            byte[] readBuf = new byte[1024];
            int readLen = 0;
            while ((readLen = s3is.read(readBuf)) > 0) {
                os.write(readBuf, 0, readLen);
            }
            s3is.close();
            os.close();
            log.debug("DownloadPdfServlet method is End");
        } catch (AmazonServiceException e) {
            log.error("AmazonServiceException :{}",e.getErrorMessage());
        } catch (FileNotFoundException e) {
            log.error("FileNotFoundException : {}",e.getMessage());
        } catch (IOException e) {
            log.error("IOException : {}",e.getMessage());
        } catch (ServiceException e) {
            throw new RuntimeException(e);
        }
    }
    private String getFormName(String formName){
        Map<String,String> map=new HashMap<>();
        map.put("Campaign Careers","CAMPAIGN_CAREERS");
        map.put("Apply Now","APPLY_NOW");
        if(!map.get(formName).isEmpty()) {
            return map.get(formName);
        }else {
            return "";
        }
    }
}
