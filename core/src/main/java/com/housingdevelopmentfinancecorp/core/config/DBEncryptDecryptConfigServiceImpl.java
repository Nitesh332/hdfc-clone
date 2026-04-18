package com.housingdevelopmentfinancecorp.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.osgi.service.metatype.annotations.Option;

@Designate(ocd = DBEncryptDecryptConfigServiceImpl.Config.class)
@Component(service = DBEncryptDecryptConfigService.class)
public class DBEncryptDecryptConfigServiceImpl implements DBEncryptDecryptConfigService{
    @ObjectClassDefinition(name = "HDFC DB Encryption Decryption Configuration", description = "Encryption/Decryption Configurations")
    public @interface Config {
        @AttributeDefinition(name = "Enable encryption/decryption", description = "Enable the encryption/decryption on the all APIs")
        boolean enable_encrypt_decrypt() default false;

        @AttributeDefinition(
                name = "Encryption Decryption Provider",
                description = "Dropdown of Encryption Decryption Provider",
                options = {
                        @Option(label = "AES SHA-256", value = "aes-sha-256"),
                        @Option(label = "MD5", value = "md5")
                })
        String encrypt_decrypt_provider() default "md5";

        @AttributeDefinition(name = "Secret Key", description = "Secret key to perform encryption/decryption")
        String secret_key();
        @AttributeDefinition(name = "padding scheme", description = "padding scheme to perform encryption/decryption")
        String cipher_instance() default "AES/ECB/PKCS5Padding";
    }

    private boolean enableEncDecrypt;
    private String encDecryptProvider;
    private String secretKey;
    private String cipherInstance;

    @Activate
    @Modified
    private void activate(Config encryptDecryptConfig) {
        this.enableEncDecrypt = encryptDecryptConfig.enable_encrypt_decrypt();
        this.encDecryptProvider = encryptDecryptConfig.encrypt_decrypt_provider();
        this.secretKey = encryptDecryptConfig.secret_key();
        this.cipherInstance = encryptDecryptConfig.cipher_instance();
    }

    @Override
    public boolean isEnableEncDecrypt() {
        return this.enableEncDecrypt;
    }

    @Override
    public String getEncDecryptProvider() {
        return this.encDecryptProvider;
    }

    @Override
    public String getSecretKey() {
        return this.secretKey;
    }

    @Override
    public String getCipherInstance() {
        return this.cipherInstance;
    }
}
