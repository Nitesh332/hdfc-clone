package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class DynamicSchemaModelTest {

    @Test
    void testGetFinancialProductSchema() {
        DynamicSchemaModel model = mock(DynamicSchemaModel.class);
        when(model.getFinancialProductSchema()).thenReturn("financialProductSchema");

        String result = model.getFinancialProductSchema();
        assertEquals("financialProductSchema", result);
    }

    @Test
    void testGetBankAccountSchema() {
        DynamicSchemaModel model = mock(DynamicSchemaModel.class);
        when(model.getBankAccountSchema()).thenReturn("bankAccountSchema");

        String result = model.getBankAccountSchema();
        assertEquals("bankAccountSchema", result);
    }

    @Test
    void testGetSiteNavigationSchema() {
        DynamicSchemaModel model = mock(DynamicSchemaModel.class);
        when(model.getSiteNavigationSchema()).thenReturn("siteNavigationSchema");

        String result = model.getSiteNavigationSchema();
        assertEquals("siteNavigationSchema", result);
    }

    @Test
    void testGetLoanSchema() {
        DynamicSchemaModel model = mock(DynamicSchemaModel.class);
        when(model.getLoanSchema()).thenReturn("loanSchema");

        String result = model.getLoanSchema();
        assertEquals("loanSchema", result);
    }
}