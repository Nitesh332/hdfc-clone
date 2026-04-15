package com.hdfcbank.pws.core.caconfig;

import org.apache.sling.caconfig.annotation.Configuration;
import org.apache.sling.caconfig.annotation.Property;

@Configuration(collection = true, label = "HDFC PWS Loans Configuration Collection ",description = "HDFC PWS Collection of Loans")
public @interface LoansCollection {
    @Property(label="Key",description = "Key")
    String key() default "";

    @Property(label="Value",description = "Value")
    String value() default "";
}
