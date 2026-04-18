package com.hdfcbank.pws.core.models;


import java.util.List;
import java.util.Map;

public interface HeaderMenuModel {
    Map<String,Object> getContentFragmentData();
    public Map<String, Object> getFooterCFData();
    public List<Map<String, String>> getFirstLevelMenu();
    public List<Map<String, String>> getSecondLevelMenu();
    public List<Map<String, String>> getThirdLevelMenu();
    public Map<String, Object> getHeaderCFData();

    Map<String, Object> getDataRefrence();
}
