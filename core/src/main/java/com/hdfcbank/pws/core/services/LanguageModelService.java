package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

public interface LanguageModelService {
    Map<String, Object> getLanguageCFData(String rootPath,String path);
    List<Map<String,Object>>getContentFragmentData(String cfRootPath);

}
