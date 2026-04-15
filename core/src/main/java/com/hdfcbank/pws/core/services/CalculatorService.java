package com.hdfcbank.pws.core.services;

import java.util.List;
import java.util.Map;

import javax.jcr.RepositoryException;

public interface CalculatorService {
	Map<String, List<String>> storeCSVDataContentFragment(String rootPath) throws RepositoryException;
}
