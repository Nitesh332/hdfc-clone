package com.hdfcbank.pws.core.models;

import java.text.ParseException;
import java.util.List;
import java.util.Map;

public interface BetterMoneyChoiceModel {
    Map<String, List<Map<String, Object>>> getBetterMoneyChoice() throws ParseException;
}
