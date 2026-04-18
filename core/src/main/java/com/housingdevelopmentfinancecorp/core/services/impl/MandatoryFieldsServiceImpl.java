package com.housingdevelopmentfinancecorp.core.services.impl;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import com.day.cq.wcm.api.NameConstants;
import org.osgi.service.component.annotations.Component;

import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.services.MandatoryFieldsService;

@Component(service = MandatoryFieldsService.class, immediate = true)
public class MandatoryFieldsServiceImpl implements MandatoryFieldsService {

	public List<String> validationForm(String formName, String country) {
		List<String> arrayList = new ArrayList<>();
		String india = HdfcHomeLoanConstants.NAME_COUNTRY;
		if (Objects.nonNull(formName) && country.equalsIgnoreCase(india)) {
			arrayList.add("name");
			arrayList.add("mobileNo");
			arrayList.add("email");
			arrayList.add("cust_pincode");
			arrayList.add("consent_content");
		} else {
			arrayList.add("name");
			arrayList.add("countryName");
			arrayList.add("countryCode");
			arrayList.add("referenceAreaCode");
			arrayList.add("mobileNo");
			arrayList.add("email");
			arrayList.add(NameConstants.PN_DT_NAME);
			arrayList.add("consent_content");
		}
		return arrayList;
	}
}
