package com.hdfcbank.pws.core.models.impl;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import com.day.cq.commons.jcr.JcrConstants;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.constants.HdfcPwsConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.OSGiService;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

import com.hdfcbank.pws.core.models.NewsPDFRowModel;
import com.hdfcbank.pws.core.services.LanguageModelService;
import com.hdfcbank.pws.core.services.PDFService;

import javax.annotation.PostConstruct;


@Model(adaptables = SlingHttpServletRequest.class, adapters = NewsPDFRowModel.class, defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)

public class NewsPDFRowModelImpl implements NewsPDFRowModel {

    @ValueMapValue
    String dataReferenceForPDFrow;

    @ValueMapValue
    String yearList;

    @ValueMapValue
    String quarterList;

    @ValueMapValue
    String monthsList;
    @OSGiService
    LanguageModelService languageModelService;

    @OSGiService
    PDFService pdfModelService;
    @OSGiService
    HDFCBankURLConfig hdfcBankURLConfig;

    @ScriptVariable
    SlingHttpServletRequest request;

    private String id;
    @PostConstruct
    private void init(){
        if(Objects.nonNull(request)){
            String componentPath = request.getResource().getPath();
            if(componentPath.contains(JcrConstants.JCR_CONTENT)){
                String nodePath = componentPath.split(JcrConstants.JCR_CONTENT)[1].replace("^[^a-zA-Z]+", "").replace("/", "-");
                if(Objects.nonNull(nodePath) && nodePath.length()>50){
                    this.id = "COMP_"+nodePath.substring(nodePath.length()/2);
                    return;
                }
                this.id = "COMP_"+nodePath;
            }
        }
    }
    @Override
    public Map<String, Object> getContentFragmentData() {
      return languageModelService.getLanguageCFData(dataReferenceForPDFrow , "");
    }
    @Override
    public List<Map<String,Object>> getMediaPdfBox() {
        if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.nonNull(dataReferenceForPDFrow)) {
            return languageModelService.getContentFragmentData(hdfcBankURLConfig.hdfcDamBaseUrl()+dataReferenceForPDFrow);
        }
        return Collections.emptyList();
    }
    @Override
    public List<Map<String,Object>> getCFFolderData() {
        if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.nonNull(dataReferenceForPDFrow)) {
            return pdfModelService.getContentFragmentData(hdfcBankURLConfig.hdfcDamBaseUrl()+dataReferenceForPDFrow);
        }
        return Collections.emptyList();
    }

    @SuppressWarnings({"java:S4144","java:S2589"})
    @Override
    public List<Map<String, Object>> getMediaRoomPdf() {
        String year = setValue(yearList);
        String mainPath = dataReferenceForPDFrow + HdfcPwsConstants.FORWARD_SLASH
                + (year != null ? (year + HdfcPwsConstants.FORWARD_SLASH) : "")
                + (quarterList != null ? (quarterList + HdfcPwsConstants.FORWARD_SLASH) : "")
                + (monthsList != null ? monthsList : "");
        if(Objects.isNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.isNull(mainPath)) {
            return Collections.emptyList();
        }
        return pdfModelService.getContentFragmentData(hdfcBankURLConfig.hdfcDamBaseUrl()+mainPath);

    }
    @SuppressWarnings({"java:S2589"})
    @Override
    public Map<String, Object> getInvestorPdf() {
        String year = setValue(yearList);
        String mainPath = dataReferenceForPDFrow + HdfcPwsConstants.FORWARD_SLASH
                + (year != null ? (year + HdfcPwsConstants.FORWARD_SLASH) : "")
                + (quarterList != null ? (quarterList + HdfcPwsConstants.FORWARD_SLASH) : "")
                + (monthsList != null ? monthsList : "");
        if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.nonNull(mainPath)) {
            return pdfModelService.getCFInvestorData(hdfcBankURLConfig.hdfcDamBaseUrl()+mainPath);
        }
        return Collections.emptyMap();
    }

    @Override
    public List<Map<String, String>> getfoldersList() {
        if(Objects.nonNull(hdfcBankURLConfig.hdfcDamBaseUrl())&&Objects.nonNull(dataReferenceForPDFrow)) {
            return pdfModelService.foldersDate(hdfcBankURLConfig.hdfcDamBaseUrl()+dataReferenceForPDFrow);
        }
        return Collections.emptyList();
    }

    @Override
    public String getYearList() {
        if(Objects.nonNull(yearList)) {
            String[] y = yearList.split("\\|");
            return y[1];
        }
        return null;
    }


    public String setValue(String yearList){
        if(Objects.nonNull(yearList)) {
            String[] y = yearList.split("\\|");
            return y[0];
        }
        return null;
    }

    public String getId(){
        return this.id;
    }

}
