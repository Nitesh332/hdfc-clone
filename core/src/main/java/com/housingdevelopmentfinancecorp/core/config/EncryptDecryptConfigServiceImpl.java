package com.housingdevelopmentfinancecorp.core.config;

import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.Designate;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;
import org.osgi.service.metatype.annotations.Option;

@Designate(ocd = EncryptDecryptConfigServiceImpl.EncryptDecryptConfig.class)
@Component(service = EncryptDecryptConfigService.class, immediate = true)
public class EncryptDecryptConfigServiceImpl implements EncryptDecryptConfigService{
    @ObjectClassDefinition(name = "HDFC Request Encryption Decryption Configuration", description = "Encryption/Decryption Configurations")
    public @interface EncryptDecryptConfig {

        @AttributeDefinition(name = "Enable encryption/decryption", description = "Enable the encryption/decryption on the all APIs")
        boolean enable_encrypt_decrypt() default false;

        @AttributeDefinition(
                name = "Encryption Decryption Provider",
                description = "Dropdown of Encryption Decryption Provider",
                options = {
                        @Option(label = "AES SHA-256", value = "aes-sha-256")
                })
        String encrypt_decrypt_provider() default "aes-sha-256";

        @AttributeDefinition(name = "Secret Key", description = "Secret key to perform encryption/decryption")
        String secret_key();
        @AttributeDefinition(name = "padding scheme", description = "padding scheme to perform encryption/decryption")
        String cipher_instance() default "AES/CBC/PKCS5Padding";
    }

    private boolean enableEncDecrypt;
    private String encDecryptProvider;
    private String secretKey;
    private String cipherInstance;

    @Activate
    @Modified
    private void activate(EncryptDecryptConfig encryptDecryptConfig) {
        this.enableEncDecrypt = encryptDecryptConfig.enable_encrypt_decrypt();
        this.encDecryptProvider = encryptDecryptConfig.encrypt_decrypt_provider();
        this.secretKey = encryptDecryptConfig.secret_key();
        this.cipherInstance=encryptDecryptConfig.cipher_instance();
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
