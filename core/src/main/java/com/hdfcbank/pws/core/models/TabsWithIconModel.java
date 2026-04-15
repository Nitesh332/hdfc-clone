package com.hdfcbank.pws.core.models;

import java.util.List;
import java.util.Map;

import javax.jcr.RepositoryException;

public interface TabsWithIconModel {
	Map<String, List<String>> getContentFragmentData() throws RepositoryException;

}
