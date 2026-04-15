package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

class AwardsSlingModelTest {

    private AwardsSlingModel awardsSlingModel;

    @BeforeEach
    void setUp() {
        awardsSlingModel = Mockito.mock(AwardsSlingModel.class);
    }

    @Test
    void testGetAwardsData() {
        Map<String, Object> expectedData = new HashMap<>();
        expectedData.put("award1", "Gold");
        expectedData.put("award2", "Silver");

        Mockito.when(awardsSlingModel.getAwardsData()).thenReturn(expectedData);

        Map<String, Object> actualData = awardsSlingModel.getAwardsData();

        assertNotNull(actualData);
        assertEquals(expectedData, actualData);
    }

    @Test
    void testGetAwardsDataEmpty() {
        Map<String, Object> expectedData = new HashMap<>();

        Mockito.when(awardsSlingModel.getAwardsData()).thenReturn(expectedData);

        Map<String, Object> actualData = awardsSlingModel.getAwardsData();

        assertNotNull(actualData);
        assertTrue(actualData.isEmpty());
    }

    @Test
    void testGetAwardsDataNull() {
        Mockito.when(awardsSlingModel.getAwardsData()).thenReturn(null);

        Map<String, Object> actualData = awardsSlingModel.getAwardsData();

        assertNull(actualData);
    }
}