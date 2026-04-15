package com.hdfcbank.pws.core.services;

import com.google.gson.JsonObject;
import javax.jcr.RepositoryException;
public interface MoxVedaRequestService {

	JsonObject storeMoxVedaRequestService(String resource);

	void storePageUrlAsNode(String[] resource) throws RepositoryException;
}
