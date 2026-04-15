package com.hdfcbank.pws.core.config;

public interface HDFCBankBranchLocatorConfig {
    String getBranchLocatorBaseUrl();
    String getCFBaseUrl();
    String getBranchLocatorDetailTemplate();
    String getIFSCBranchLocatorTemplate();
    String getEmptyPageTemplate();
}
