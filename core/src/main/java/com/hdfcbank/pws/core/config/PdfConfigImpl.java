package com.hdfcbank.pws.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

import java.util.HashMap;
import java.util.Map;

@Designate(ocd = PdfConfigImpl.Config.class)
@Component(service = PdfConfig.class)
public class PdfConfigImpl implements PdfConfig {
    private Map<String, String> extensionIconMap = new HashMap<>();
    private Map<String, String> thirdPartyIconMap = new HashMap<>();
    private String defaultIcon;

    @ObjectClassDefinition(name = "HDFC Bank PDF Configuration", description = "HDFC Bank PDF Configuration. Configuration format should be (extension:icon-path) (Ex:- 'pdf:/content/dam/hdfcbankpws/in/en/pdf/pdf-icon.svg')")
    public @interface Config {
        @AttributeDefinition(name = "Extension to Icon Mapping", description = "Extension to Icon Mapping Ex:-'pdf:/content/dam/hdfcbankpws/in/en/pdf/pdf-icon.svg'")
        String[] extensionIcons();

        @AttributeDefinition(name = "Third Party to Icon Mapping", description = "Third Party to Icon Mapping Ex:-'www.youtube.com:/content/dam/hdfcbankpws/video/video-icon.svg'")
        String[] thirdPartyIcons();

        @AttributeDefinition(name = "Default Icon", description = "Default Icon for unknown extensions Ex:- '/content/dam/hdfcbankpws/defaultIcon.svg'")
        String defaultIcon();
    }

    @Activate
    @Modified
    private void activate(Config pdfConfig) {
        this.extensionIconMap = mapExtensionsToIcons(pdfConfig.extensionIcons());
        this.thirdPartyIconMap = mapExtensionsToIcons(pdfConfig.thirdPartyIcons());
        this.defaultIcon = pdfConfig.defaultIcon();
    }

    private Map<String, String> mapExtensionsToIcons(String[] extensionIcons) {
        Map<String, String> iconMap = new HashMap<>();
        if (extensionIcons != null) {
            for (String extIconPair : extensionIcons) {
                String[] parts = extIconPair.split(":");
                if (parts.length == 2) {
                    iconMap.put(parts[0].trim().toLowerCase(), parts[1].trim());
                }
            }
        }
        return iconMap;
    }

    @Override
    public String setIconForUrl(String url) {
        String fileExtension = getFileExtension(url);
        String icon = extensionIconMap.get(fileExtension);
        if (icon == null) {
            icon = thirdPartyIconMap.get(fileExtension);
        }
        String resultIcon;
        if (icon != null) {
            resultIcon = icon;
        } else if (defaultIcon != null) {
            resultIcon = defaultIcon;
        } else {
            resultIcon = "";
        }
        return resultIcon;
    }

    private String getFileExtension(String url) {
        if (url == null || url.trim().isEmpty()) {
            return "";
        }

        // Check if URL contains a file extension (e.g., .pdf, .jpg, etc.)
        int lastDotIndex = url.lastIndexOf('.');
        if (lastDotIndex != -1 && lastDotIndex > url.lastIndexOf('/')) {
            // Extract the file extension if present
            return url.substring(lastDotIndex + 1).toLowerCase();
        }

        // If no file extension is found, return the domain (host) of the URL
        try {
            java.net.URL urlObject = new java.net.URL(url);
            return urlObject.getHost().toLowerCase();
        } catch (java.net.MalformedURLException e) {
            return "";  // Return empty if the URL is invalid
        }
    }
}
