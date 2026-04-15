package com.hdfcbank.pws.core.caconfig;

import org.apache.sling.caconfig.annotation.Configuration;
import org.apache.sling.caconfig.annotation.Property;

@Configuration(collection = true, label = "HDFC PWS Cards Configuration Collection ",description = "HDFC PWS Collection of Cards")
public @interface CardsCollection {
    @Property(label="Key",description = "Key")
    String key() default "";

    @Property(label="Value",description = "Value")
    String value() default "";
}
