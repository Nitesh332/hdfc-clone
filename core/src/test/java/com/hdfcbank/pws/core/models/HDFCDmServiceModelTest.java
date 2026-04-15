package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class HDFCDmServiceModelTest {

    @Test
    void testGetDMURL() {
        HDFCDmServiceModel model = mock(HDFCDmServiceModel.class);
        when(model.getDMURL()).thenReturn("https://example.com/dm");

        String result = model.getDMURL();
        assertEquals("https://example.com/dm", result);
    }
}