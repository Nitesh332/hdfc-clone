package com.hdfcbank.pws.core.services;

import com.google.gson.JsonArray;


public interface BranchLocatorCFService {
    JsonArray branchLocatorCFResponse(String city,String state);
    JsonArray getBranchesByPincode(String type,String pincode);
    JsonArray getBranchesByCity(String type,String city);
     void getBranchLocatorCFResponse();
}
