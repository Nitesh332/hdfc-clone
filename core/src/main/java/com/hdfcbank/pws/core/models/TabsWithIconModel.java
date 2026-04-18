package com.hdfcbank.pws.core.models;

import javax.jcr.RepositoryException;
import java.util.List;
import java.util.Map;

public interface TabsWithIconModel {
    Map<String, List<String>>  getContentFragmentData() throws RepositoryException;

}
