package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import javax.jcr.RepositoryException;

import com.housingdevelopmentfinancecorp.core.models.ManagementTeamModel;

public interface ManagementTeamService {
	List<ManagementTeamModel> getDataManagementTeamModel(String searchPath, String asc_desc) throws RepositoryException;
}
