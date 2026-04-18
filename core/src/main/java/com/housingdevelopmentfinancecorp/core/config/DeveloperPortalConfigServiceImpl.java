package com.housingdevelopmentfinancecorp.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

@Designate(ocd = DeveloperPortalConfigServiceImpl.DeveloperPortalConfig.class)
@Component(service = DeveloperPortalConfigService.class, immediate = true)
public class DeveloperPortalConfigServiceImpl implements DeveloperPortalConfigService{

    String apiEndpoint;
    String apiScope;
    String apiTransactionID;
    String apiKey;
    String apiCookie;
    String privateKey;
    String certificateAlias;
    String userName;

    boolean enableEncryptDecrypt;
    @ObjectClassDefinition(name = "HDFC Bank Developer Portal Configuration", description = "HDFC Bank Developer Portal Configuration")
    public @interface DeveloperPortalConfig {
        @AttributeDefinition(name = "Enable encryption/decryption", description = "Enable the encryption/decryption on the all APIs")
        boolean enableEncryptDecrypt() default true;

        @AttributeDefinition(name = "API Endpoint", description = "API Endpoint")
        String apiEndpoint() default "https://api-uat.hdfcbank.com/api/v1/pamsProjectSearch";

        @AttributeDefinition(name = "API Scope", description = "API Scope")
        String apiScope() default "projectlisting";

        @AttributeDefinition(name = "API Transaction ID", description = "API Transaction ID")
        String apiTransactionId() default "as78as78as";

        @AttributeDefinition(name = "API Key", description = "API Key")
        String apiKey() default "uEEKeMfxqPkr99NXAIJYSyDOKSL0ByTDXUdDbJj4VyFZ5Pjs";

        @AttributeDefinition(name = "Cookie", description = "Cookie")
        String apiCookie() default "HDB01ae0313=01517135e922b7310436e5796a8bb3f06314685e490ed6f1ee272fc41a4ad71cc3961682496e1b0f75a3c7269fc23d412a732c9cf9";

        @AttributeDefinition(name = "Private Key", description = "Private Key")
        String apiPrivateKey() default "-----BEGIN PRIVATE KEY----- MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDGk6wVUAKCGi43 Q0BM2WiAKk3MQ2lhe/SnakJrueD2l0t4u5kR/9im/QEH/UdBrvMIJblqYlo72ijm wnMVvYSeI6UHGOAFekg4I2wp3CWUgwiED51mbQNmjj6dFpUeILrhaf7jLxrpCVV7 SClawJNY5iI2C1omPeDbJBcCTgyQYXn7eDIN6pZSnHnYfn6z41pJKK9TobYJsXa+ IWkq5nDK3LWIBlOhQI1XBb59bUphEjs9nXId7vlSBfVPrPWR3NES4juSxHW+GJ/d kIfU/jRkk99XB8O3ftKi6/NJk+t7ecCghRL856Bib2MoKQuNYzWI7t6sp/grwlAy Q53+DPV7AgMBAAECggEATpz9nj5bj9f/fd9A4GudZEfbHsd9O5uQAosdmnou5lCF D1ntQmPwCEPXGauafxVcn1gX7FbddB5s3NYUK4Ios1ZXKdUeMuzzFE5prrS5p+6r +2QXIwp7MymS/iuHgzLf6QdGYfgvBhys2654uLXOX35UAuNBoCwVDYxfE4mEjc9l 4uxYNFDDAnwpi/zj+lMoMyFmpCi82ZWe6LSccXU5Taq1H+NzxgM3yw4tWFTiPA5P U8tyNr9TxBLxMedKyVPhvDoz8L7df75vACHDOD7OsnQeuwZRasVl/VZAw0GR/Bzk JvnlwAsk/s344liRfEvDsIhOVCVJXWsx0FPO3RI7mQKBgQD3zgC8l7Fj/LYKOgKf DVg1+RW6HoV1I3GKChV1TWEpeA85q21QeIEWFSSneRea5sy3ehNqpAsLCF1PVnTP 7haz5nY/JHYxwgsVkVjxdRisEM4WSTtXqNIv9KMV6/0rL9vmPaM3z7me1fT8xoPB Wk2o7kaki6svXnFvtLPJqp4itQKBgQDNJOPRN/kCJwUr5nMcr5SUVI7AdnIx+i+y x9g88JjMRdjfWFWaqauqJhWKAJK3oN2wqGMps/PU1jKdxomXr8P97vXx9mTHms3c Z9FK3z183nmmSnryGZlWgo0z53y1rnxF4QMPuA8kQGdXA+yXNAJbpqA57VPWC+We u0EUKrDlbwKBgQCgsONlaHDNx9g8NXXxsfObvFRMhvJADaXYv8U+ddklzQcCfJm8 bwg2S6ujNjEKb9QcvnrM0mee1eO8SPIiy9/I9Q+Ezp4ekhgh+kjU+vvuyE77wK1M oNr74gXHd2qKkNRmL14iGP/jchcVu51AytBFVY5VsYRmiTXCHEnh4lP9aQKBgCGX F8KLQreqgftFObYJve9nxRQYkOxEBgllFbAsySgxi6hOg33WqGgs4jv9igiNS5+A gvQyJgvEovcYqjDvM81hkl3zNV9Fps2fJjL3SM8ocozbBzSbInN63voPvmjVUD30 8RZi0f/il8k0uEmt13EAYJ37kU2sFwYdrTNLJjn7AoGAMHABLdr8wOSoxmdIyzIS 7ifvUk9M7VCZZbiktQp5uT8iUgNLYkjbREs7IOKZNIFXoIgivI9OGVbi7ycduYwa J4OekNoImeucPyxOGNpqGpnl61W5MKQM6aAexFduHyHm4TE7ayN2L2wQO6Nxw6nt 7O/lDx/XucH31dXvOqjk8Kk= -----END PRIVATE KEY-----";

        @AttributeDefinition(name = "Certificate Alias", description = "Certificate Alias")
        String certificateAlias() default "certalias___1737099550862";

        @AttributeDefinition(name = "User Name", description = "User Name")
        String userName() default "hdfc-system-user";
    }
    @Activate
    @Modified
    private void init(DeveloperPortalConfig developerPortalConfig){
        this.apiEndpoint= developerPortalConfig.apiEndpoint();
        this.apiScope=developerPortalConfig.apiScope();
        this.apiTransactionID=developerPortalConfig.apiTransactionId();
        this.apiKey=developerPortalConfig.apiKey();
        this.apiCookie= developerPortalConfig.apiCookie();
        this.privateKey=developerPortalConfig.apiPrivateKey();
        this.certificateAlias=developerPortalConfig.certificateAlias();
        this.userName= developerPortalConfig.userName();
        this.enableEncryptDecrypt = developerPortalConfig.enableEncryptDecrypt();
    }

    @Override
    public String getApiEndpoint() {
        return this.apiEndpoint;
    }
    @Override
    public String getApiScope() {
        return this.apiScope;
    }
    @Override
    public String getApiTransactionID() {
        return this.apiTransactionID;
    }
    @Override
    public String getApiKey() {
        return this.apiKey;
    }
    @Override
    public String getApiCookie() {
        return this.apiCookie;
    }
    @Override
    public String getPrivateKey() {
        return this.privateKey;
    }
    @Override
    public String getCertificateAlias() {
        return this.certificateAlias;
    }
    @Override
    public String getUserName() {
        return this.userName;
    }
    @Override
    public boolean isEnableEncryptDecrypt() {
        return enableEncryptDecrypt;
    }
}
