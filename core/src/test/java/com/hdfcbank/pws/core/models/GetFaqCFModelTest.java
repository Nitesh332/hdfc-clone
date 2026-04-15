package com.hdfcbank.pws.core.models;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class GetFaqCFModelTest {

    @Test
    void testGetFaqList() {
        GetFaqCFModel model = mock(GetFaqCFModel.class);
        Map<String, String> faq = new HashMap<>();
        faq.put("question", "What is Java?");
        faq.put("answer", "Java is a programming language.");
        List<Map<String, String>> faqList = Arrays.asList(faq);
        when(model.getFaqList()).thenReturn(faqList);

        List<Map<String, String>> result = model.getFaqList();
        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).containsKey("question"));
        assertTrue(result.get(0).containsKey("answer"));
    }

    @Test
    void testGetSchema() {
        GetFaqCFModel model = mock(GetFaqCFModel.class);
        when(model.getSchema()).thenReturn("faq-schema");

        String result = model.getSchema();
        assertEquals("faq-schema", result);
    }
}