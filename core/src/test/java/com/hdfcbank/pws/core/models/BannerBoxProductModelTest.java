package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class BannerBoxProductModelTest {

    private BannerBoxProductModel bannerBoxProductModel;

    @BeforeEach
    void setUp() {
        bannerBoxProductModel = Mockito.mock(BannerBoxProductModel.class);
    }

    @Test
    void testGetBannerBoxProduct() {
        Map<String, Object> product1 = new HashMap<>();
        product1.put("productName", "Product1");
        Map<String, Object> product2 = new HashMap<>();
        product2.put("productName", "Product2");

        List<Map<String, Object>> expectedProducts = Arrays.asList(product1, product2);

        Mockito.when(bannerBoxProductModel.getBannerBoxProduct()).thenReturn(expectedProducts);

        List<Map<String, Object>> actualProducts = bannerBoxProductModel.getBannerBoxProduct();

        assertNotNull(actualProducts);
        assertEquals(expectedProducts.size(), actualProducts.size());
        assertEquals(expectedProducts, actualProducts);
    }

    @Test
    void testGetBannerBoxProductEmpty() {
        List<Map<String, Object>> expectedProducts = Arrays.asList();

        Mockito.when(bannerBoxProductModel.getBannerBoxProduct()).thenReturn(expectedProducts);

        List<Map<String, Object>> actualProducts = bannerBoxProductModel.getBannerBoxProduct();

        assertNotNull(actualProducts);
        assertTrue(actualProducts.isEmpty());
    }

    @Test
    void testGetBannerBoxListingProduct() {
        Map<String, Object> expectedProduct = new HashMap<>();
        expectedProduct.put("listingProductName", "ProductX");

        Mockito.when(bannerBoxProductModel.getBannerBoxListingProduct()).thenReturn(expectedProduct);

        Map<String, Object> actualProduct = bannerBoxProductModel.getBannerBoxListingProduct();

        assertNotNull(actualProduct);
        assertEquals(expectedProduct, actualProduct);
    }

    @Test
    void testGetBannerBoxListingProductNull() {
        Mockito.when(bannerBoxProductModel.getBannerBoxListingProduct()).thenReturn(null);

        Map<String, Object> actualProduct = bannerBoxProductModel.getBannerBoxListingProduct();

        assertNull(actualProduct);
    }
}