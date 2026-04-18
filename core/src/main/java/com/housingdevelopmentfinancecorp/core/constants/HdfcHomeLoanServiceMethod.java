package com.housingdevelopmentfinancecorp.core.constants;

import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.ArrayList;
import java.util.List;

import org.apache.sling.api.servlets.HttpConstants;

public class HdfcHomeLoanServiceMethod {

	private String methodName;

	private String methodURL;

	private String httpMethod;

	private HdfcHomeLoanServiceMethod(String methodName, String methodURL, String httpMethod) {
		this.methodName = methodName;
		this.methodURL = methodURL;
		this.httpMethod = httpMethod;
	}

	public static final List<HdfcHomeLoanServiceMethod> allMethods()
			throws IllegalArgumentException, IllegalAccessException {
		List<HdfcHomeLoanServiceMethod> methods = new ArrayList<>();
		Field[] fields = HdfcHomeLoanServiceMethod.class.getDeclaredFields();

		for (Field field : fields) {
			if (Modifier.isStatic(field.getModifiers())) {
				methods.add((HdfcHomeLoanServiceMethod) field.get(null));
			}
		}

		return methods;
	}

	public String getMethodName() {
		return methodName;
	}

	public String getMethodURL() {
		return methodURL;
	}

	public String getHTTPMethod() {
		return this.httpMethod;
	}

	public String toString() {
		return "API invoking selector --> " + this.methodName + ", invokes --> " + this.methodURL + ", with method --> "
				+ this.httpMethod;
	}

	public static final HdfcHomeLoanServiceMethod HDFC_HOME_LOAN_GLABAL_API_GET = new HdfcHomeLoanServiceMethod(
			"article-search-api-get", "get", HttpConstants.METHOD_GET);
	public static final HdfcHomeLoanServiceMethod BRANCH_LOCATOR_REST_API = new HdfcHomeLoanServiceMethod(
			"branch_locator_rest_api", "get", HttpConstants.METHOD_GET);

}
