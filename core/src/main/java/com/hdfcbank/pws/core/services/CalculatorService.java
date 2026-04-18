package com.hdfcbank.pws.core.services;



import javax.jcr.RepositoryException;
import java.util.List;
import java.util.Map;

public interface CalculatorService {
     Map<String, List<String>> storeCSVDataContentFragment(String rootPath) throws RepositoryException;
}
