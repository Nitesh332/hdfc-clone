package com.hdfcbank.pws.core.models;
import com.hdfcbank.pws.core.constants.Literals;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.SlingHttpServletResponse;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ScriptVariable;
import org.apache.sling.models.annotations.injectorspecific.Self;

import javax.annotation.PostConstruct;

@Model(adaptables= SlingHttpServletRequest.class,defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class ErrorPageModel {
    @Self
    SlingHttpServletRequest request;

    @ScriptVariable
    SlingHttpServletResponse response;

    String errorPageUrl;

    public String getHdfcErrorPage()
    {
        return Literals.HDFC_PWS_ERROR_PAGE;
    }
    @PostConstruct
    public void init() {

        if(response != null){
            response.setStatus(404);
        }

        String requestURL = request.getRequestURL().toString();
        if(requestURL.contains(Literals.HDFC_ROOT_PATH))
        {
            errorPageUrl=getHdfcErrorPage();
        }
    }

    public String getErrorPageUrl() {
        return errorPageUrl;
    }
}
