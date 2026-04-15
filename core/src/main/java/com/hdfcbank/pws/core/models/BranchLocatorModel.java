package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

public interface BranchLocatorModel {
    List<Map<String, Object>>  getAllBranchData();

    Map<String, Object> getCFBranchData();
    List<Map<String, String>> getValue();

}
