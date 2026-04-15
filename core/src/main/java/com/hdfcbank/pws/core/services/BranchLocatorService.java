package com.hdfcbank.pws.core.services;

import com.google.gson.JsonArray;

public interface BranchLocatorService {
  JsonArray cityList(String path);
}
