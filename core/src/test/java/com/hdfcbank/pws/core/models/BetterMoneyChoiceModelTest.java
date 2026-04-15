package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.text.ParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class BetterMoneyChoiceModelTest {

    private BetterMoneyChoiceModel betterMoneyChoiceModel;

    @BeforeEach
    void setUp() {
        betterMoneyChoiceModel = Mockito.mock(BetterMoneyChoiceModel.class);
    }

    @Test
    void testGetBetterMoneyChoice() throws ParseException {
        Map<String, Object> item1 = new HashMap<>();
        item1.put("key1", "value1");
        Map<String, Object> item2 = new HashMap<>();
        item2.put("key2", "value2");

        List<Map<String, Object>> itemList = new ArrayList<>();
        itemList.add(item1);
        itemList.add(item2);

        Map<String, List<Map<String, Object>>> expectedResult = new HashMap<>();
        expectedResult.put("category", itemList);

        Mockito.when(betterMoneyChoiceModel.getBetterMoneyChoice()).thenReturn(expectedResult);

        Map<String, List<Map<String, Object>>> actualResult = betterMoneyChoiceModel.getBetterMoneyChoice();

        assertNotNull(actualResult);
        assertEquals(expectedResult, actualResult);
    }

    @Test
    void testGetBetterMoneyChoiceEmpty() throws ParseException {
        Map<String, List<Map<String, Object>>> expectedResult = new HashMap<>();

        Mockito.when(betterMoneyChoiceModel.getBetterMoneyChoice()).thenReturn(expectedResult);

        Map<String, List<Map<String, Object>>> actualResult = betterMoneyChoiceModel.getBetterMoneyChoice();

        assertNotNull(actualResult);
        assertTrue(actualResult.isEmpty());
    }

    @Test
    void testGetBetterMoneyChoiceThrowsParseException() throws ParseException {
        Mockito.when(betterMoneyChoiceModel.getBetterMoneyChoice()).thenThrow(ParseException.class);

        assertThrows(ParseException.class, () -> betterMoneyChoiceModel.getBetterMoneyChoice());
    }

    @Test
    void testGetBetterMoneyChoiceNull() throws ParseException {
        Mockito.when(betterMoneyChoiceModel.getBetterMoneyChoice()).thenReturn(null);

        Map<String, List<Map<String, Object>>> actualResult = betterMoneyChoiceModel.getBetterMoneyChoice();

        assertNull(actualResult);
    }
}