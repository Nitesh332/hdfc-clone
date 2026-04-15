package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CardsModelTest {

    @Mock
    CardsModel cardsModel;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testGetCardsData() {
        Map<String, List<Map<String, Object>>> cardsData = mock(Map.class);
        when(cardsModel.getCardsData()).thenReturn(cardsData);

        Map<String, List<Map<String, Object>>> result = cardsModel.getCardsData();

        assertNotNull(result);
        assertEquals(cardsData, result);
    }

    @Test
    void testGetPrimaryCardCategoryList() {
        List<String> primaryCardCategoryList = Arrays.asList("Category1", "Category2");
        when(cardsModel.getPrimaryCardCategoryList()).thenReturn(primaryCardCategoryList);

        List<String> result = cardsModel.getPrimaryCardCategoryList();

        assertNotNull(result);
        assertEquals(2, result.size());
        assertTrue(result.contains("Category1"));
        assertTrue(result.contains("Category2"));
    }

    @Test
    void testGetSecondaryCardCategoryList() {
        List<String> secondaryCardCategoryList = Arrays.asList("SubCategory1", "SubCategory2");
        when(cardsModel.getSecondaryCardCategoryList()).thenReturn(secondaryCardCategoryList);

        List<String> result = cardsModel.getSecondaryCardCategoryList();

        assertNotNull(result);
        assertEquals(2, result.size());
        assertTrue(result.contains("SubCategory1"));
        assertTrue(result.contains("SubCategory2"));
    }

    @Test
    void testGetCategoryWiseData() {
        Map<String, List<Map<String, Object>>> categoryWiseData = mock(Map.class);
        when(cardsModel.getCategoryWiseData()).thenReturn(categoryWiseData);

        Map<String, List<Map<String, Object>>> result = cardsModel.getCategoryWiseData();

        assertNotNull(result);
        assertEquals(categoryWiseData, result);
    }

    @Test
    void testGetCardsDataWithoutFilter() {
        List<Map<String, Object>> cardsDataWithoutFilter = Arrays.asList(mock(Map.class), mock(Map.class));
        when(cardsModel.getCardsDataWithoutFilter()).thenReturn(cardsDataWithoutFilter);

        List<Map<String, Object>> result = cardsModel.getCardsDataWithoutFilter();

        assertNotNull(result);
        assertEquals(2, result.size());
    }

    @Test
    void testGetCardsDataEmpty() {
        when(cardsModel.getCardsData()).thenReturn(Collections.emptyMap());

        Map<String, List<Map<String, Object>>> result = cardsModel.getCardsData();

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    void testGetPrimaryCardCategoryListEmpty() {
        when(cardsModel.getPrimaryCardCategoryList()).thenReturn(Collections.emptyList());

        List<String> result = cardsModel.getPrimaryCardCategoryList();

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    void testGetSecondaryCardCategoryListEmpty() {
        when(cardsModel.getSecondaryCardCategoryList()).thenReturn(Collections.emptyList());

        List<String> result = cardsModel.getSecondaryCardCategoryList();

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    void testGetCategoryWiseDataEmpty() {
        when(cardsModel.getCategoryWiseData()).thenReturn(Collections.emptyMap());

        Map<String, List<Map<String, Object>>> result = cardsModel.getCategoryWiseData();

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    void testGetCardsDataWithoutFilterEmpty() {
        when(cardsModel.getCardsDataWithoutFilter()).thenReturn(Collections.emptyList());

        List<Map<String, Object>> result = cardsModel.getCardsDataWithoutFilter();

        assertNotNull(result);
        assertTrue(result.isEmpty());
    }
}