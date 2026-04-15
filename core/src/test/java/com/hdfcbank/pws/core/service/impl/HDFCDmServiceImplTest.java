package com.hdfcbank.pws.core.service.impl;

import com.day.cq.dam.api.Asset;
import com.day.cq.dam.scene7.api.constants.Scene7Constants;
import com.hdfcbank.pws.core.config.HDFCBankURLConfig;
import com.hdfcbank.pws.core.services.ResourceHelper;
import com.hdfcbank.pws.core.services.impl.HDFCDmServiceImpl;
import io.wcm.testing.mock.aem.junit5.AemContextExtension;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.api.resource.Resource;
import org.apache.sling.api.resource.ResourceResolver;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith({AemContextExtension.class, MockitoExtension.class})
 class HDFCDmServiceImplTest {
    public static String DAM_EXAMPLE_COM="https://dam.example.com";
    public static String IMAGE="image";
    public static String EXAMPLE_IMAGE_JPG="example-image.jpg";
    public static String WEBP_APHA="webp-alpha";
    public static String CONTENT_DAM_EXAMPLE_JPG="/content/dam/example.jpg";
    @Mock
    private ResourceHelper resourceHelper;  // Assuming ResourceHelper is the class with getResourceResolver method.

    @Mock
    private SlingHttpServletRequest req;

    @Mock
    private ResourceResolver resourceResolver;

    @Mock
    private Resource assetResource;

    @Mock
    HDFCBankURLConfig hdfcBankURLConfig;

    @Mock
    private Asset asset;
    @InjectMocks
    private HDFCDmServiceImpl hdfcDmService;  // Assuming the class containing the getURL method is ImageURLService.

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this); // Initialize mock objects
    }

    @Test
    void testGetURL_ValidAsset() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        String deviceType="mobile";
        // Mock the Asset retrieval
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(EXAMPLE_IMAGE_JPG);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)).thenReturn(IMAGE);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_DOMAIN)).thenReturn(DAM_EXAMPLE_COM);

        // Act
        String result = hdfcDmService.getURL(req, imageURL, isWCMDisabled, imageFormat,deviceType);

        // Assert
        assertNotNull(result);
        assertEquals("https://dam.example.comis/content/example-image.jpg?fmt=webp-alpha", result);
    }

    @Test
    void testGetURL_AssetNotFound() {
        // Arrange
        String imageURL = "/content/dam/nonexistent.jpg";
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;
        String deviceType="mobile";
        // Act
        String result = hdfcDmService.getURL(req, imageURL, isWCMDisabled, imageFormat,deviceType);

        // Assert
        assertEquals("", result);  // Should return the input URL if asset is not found
    }

    @Test
    void testGetURL_AssetWithoutS7File() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;
        String deviceType="mobile";
        // Mock the Asset retrieval
        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(null);

        // Act
        String result = hdfcDmService.getURL(req, imageURL, isWCMDisabled, imageFormat,deviceType);

        // Assert
        assertEquals(imageURL, result);  // Should return the input URL if the asset does not contain the S7_FILE metadata
    }

//    @Test
//    void testGetURL_WithWCMDisabled() {
//        // Arrange
//        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
//        boolean isWCMDisabled = true;
//        String imageFormat = WEBP_APHA;
//
//        // Mock the Asset retrieval
//        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
//        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
//        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
//        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(EXAMPLE_IMAGE_JPG);
//        when(asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)).thenReturn(IMAGE);
//        when(asset.getMetadataValue(Scene7Constants.PN_S7_DOMAIN)).thenReturn(DAM_EXAMPLE_COM);
//        when(hdfcBankURLConfig.getDisableDMDomain()).thenReturn(false);
//        // Act
//        String result = hdfcDmService.getURL(req, imageURL, isWCMDisabled, imageFormat);
//
//        // Assert
//        assertNotNull(result);
//        assertEquals("/is/content/example-image.jpg", result);
//    }

    @Test
    void testGetURL_WithEmptyImageFormat() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = "";
        String deviceType="";
        // Mock the Asset retrieval
        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(EXAMPLE_IMAGE_JPG);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)).thenReturn(IMAGE);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_DOMAIN)).thenReturn(DAM_EXAMPLE_COM);

        // Act
        String result = hdfcDmService.getURL(req, imageURL, isWCMDisabled, imageFormat,deviceType);

        // Assert
        assertNotNull(result);
        assertEquals("https://dam.example.comis/content/example-image.jpg?fmt=webp-alpha", result);  // Should return default image path
    }

    @Test
    void testGetURL_ExceptionHandling() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;
        String deviceType=null;
        // Mock the exception
        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenThrow(new RuntimeException("Test Exception"));

        // Act
        String result = hdfcDmService.getURL(req, imageURL, isWCMDisabled, imageFormat,deviceType);

        // Assert
        assertEquals("", result);  // Should return an empty string if exception occurs
    }

    @Test
    void testGetImageFormatURL_ValidAsset() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;


        // Mock the Asset retrieval
        when( resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.isLive()).thenReturn(true);
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(EXAMPLE_IMAGE_JPG);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)).thenReturn(IMAGE);

        // Act
        String result = hdfcDmService.getImageFormatURL(imageURL, isWCMDisabled, imageFormat);

        // Assert
        assertNotNull(result);
        assertEquals("/is/content/example-image.jpg", result);
    }

    @Test
    void testGetImageFormatURL_AssetNotFound() {
        // Arrange
        String imageURL = "/content/dam/nonexistent.jpg";
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;

        // Mock asset resource to be null
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenReturn(null);

        // Act
        String result = hdfcDmService.getImageFormatURL(imageURL, isWCMDisabled, imageFormat);

        // Assert
        assertEquals(imageURL, result);  // Should return the input URL if asset is not found
    }

    @Test
    void testGetImageFormatURL_AssetWithoutS7File() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;

        // Mock the Asset retrieval
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(null);

        // Act
        String result = hdfcDmService.getImageFormatURL(imageURL, isWCMDisabled, imageFormat);

        // Assert
        assertEquals(imageURL, result);  // Should return the input URL if the asset does not contain the S7_FILE metadata
    }

    @Test
    void testGetImageFormatURL_WithWCMDisabled() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = true;
        String imageFormat = WEBP_APHA;

        // Mock the Asset retrieval
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(EXAMPLE_IMAGE_JPG);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)).thenReturn(IMAGE);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_DOMAIN)).thenReturn(DAM_EXAMPLE_COM);

        // Act
        String result = hdfcDmService.getImageFormatURL(imageURL, isWCMDisabled, imageFormat);

        // Assert
        assertNotNull(result);
        assertEquals("https://dam.example.comis/content/example-image.jpg?fmt=webp-alpha", result);
    }

    @Test
    void testGetImageFormatURL_WithEmptyImageFormat() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = "";

        // Mock the Asset retrieval
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenReturn(assetResource);
        when(assetResource.adaptTo(Asset.class)).thenReturn(asset);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_FILE)).thenReturn(EXAMPLE_IMAGE_JPG);
        when(asset.getMetadataValue(Scene7Constants.PN_S7_TYPE)).thenReturn(IMAGE);
        // Act
        String result = hdfcDmService.getImageFormatURL(imageURL, isWCMDisabled, imageFormat);

        // Assert
        assertNotNull(result);
        assertEquals("/is/content/example-image.jpg", result);  // Should return default image path
    }

    @Test
    void testGetImageFormatURL_ExceptionHandling() {
        // Arrange
        String imageURL = CONTENT_DAM_EXAMPLE_JPG;
        boolean isWCMDisabled = false;
        String imageFormat = WEBP_APHA;

        // Mock the exception
        when(resourceHelper.getResourceResolver()).thenReturn(resourceResolver);
        when(resourceResolver.getResource(imageURL)).thenThrow(new RuntimeException("Test Exception"));

        // Act
        String result = hdfcDmService.getImageFormatURL(imageURL, isWCMDisabled, imageFormat);

        // Assert
        assertEquals("", result);  // Should return an empty string if exception occurs
    }
}
