package com.housingdevelopmentfinancecorp.core.apihandler.encryptdecrypt;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.google.gson.JsonObject;
import com.housingdevelopmentfinancecorp.core.config.DBEncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.HdfcHomeLoanConstants;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.exceptions.ServiceException;
import com.housingdevelopmentfinancecorp.core.factory.services.APIHandlerService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptServiceProviderFactory;

@Component(service = APIHandlerService.class, immediate = true, property = {
		HdfcHomeLoanConstants.API_NAME + "=" + Literals.Handlers.ENCRYPT_DATA_HANDLER })
public class EncryptDataHandler implements APIHandlerService {

	@Reference
	DBEncryptDecryptConfigService dbEncryptDecryptConfigService;

	@Reference
	EncrypDecryptServiceProviderFactory encrypDecryptServiceProviderFactory;

	@Override
	public String executeCall(JsonObject requestJson) throws ServiceException {
		String encDecryptProvider = dbEncryptDecryptConfigService.getEncDecryptProvider();
		EncrypDecryptService encrypDecryptService = encrypDecryptServiceProviderFactory
				.getEncryptDecryptServiceProvider(encDecryptProvider);
		return encrypDecryptService.encryptData(requestJson.toString());
	}
}
