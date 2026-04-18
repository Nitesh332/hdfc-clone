package com.housingdevelopmentfinancecorp.core.services;

import java.util.List;

import com.housingdevelopmentfinancecorp.core.models.MilestoneModel;

public interface MilestoneSlingModelService {

	List<MilestoneModel> getMilestoneModel(String searchPath, ResourceHelper resourceHelper, String asc_desc);

}
