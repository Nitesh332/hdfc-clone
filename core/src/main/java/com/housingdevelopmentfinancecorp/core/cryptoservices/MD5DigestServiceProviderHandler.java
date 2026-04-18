package com.housingdevelopmentfinancecorp.core.cryptoservices;

import java.io.UnsupportedEncodingException;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.Charset;
import java.security.InvalidKeyException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;
import java.util.Base64;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.spec.SecretKeySpec;

import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.housingdevelopmentfinancecorp.core.config.DBEncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.config.EncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(service = EncrypDecryptService.class, property = {
		Literals.SERVICE_NAME + "=" + Literals.EncryptDecryptConstants.MD5 })
public class MD5DigestServiceProviderHandler implements EncrypDecryptService {
	private static final Logger log= LoggerFactory.getLogger(MD5DigestServiceProviderHandler.class);
	@Reference
	DBEncryptDecryptConfigService dbEncryptDecryptConfigService;
	@Reference
	EncryptDecryptConfigService encryptDecryptConfigService;

	@Override
	public String encryptData(String data) {
		try {

			String key = dbEncryptDecryptConfigService.getSecretKey();
			byte[] bytes = key.getBytes();
			byte[] bytes1 = MessageDigest.getInstance(Literals.EncryptDecryptConstants.MD5).digest(bytes);
			byte[] bytes2 = Arrays.copyOf(bytes1, 16);
			SecretKeySpec skey = new SecretKeySpec(bytes2, "AES");

			String base64EncodedString = "";
			Cipher cipher = Cipher.getInstance(dbEncryptDecryptConfigService.getCipherInstance());
			cipher.init(Cipher.ENCRYPT_MODE, skey);
			byte[] encrypted = cipher.doFinal(data.getBytes(Charset.defaultCharset()));
			base64EncodedString = new String(encodeBase64(encrypted));
			String urlEncodedStr = URLEncoder.encode(base64EncodedString, "UTF-8");
			log.debug("URL EcodedStr String: {}",urlEncodedStr);
			return urlEncodedStr;
		} catch (NoSuchAlgorithmException | InvalidKeyException | NoSuchPaddingException
				 | IllegalBlockSizeException | BadPaddingException | UnsupportedEncodingException e) {
			throw new DecryptionException("Error while decrypting data", e);
		}
	}

	@Override
	public String decryptData(String encodedString) {
		try {
			String key = dbEncryptDecryptConfigService.getSecretKey();
			byte[] bytes = key.getBytes();
			byte[] bytes1 = MessageDigest.getInstance(Literals.EncryptDecryptConstants.MD5).digest(bytes);
			byte[] bytes2 = Arrays.copyOf(bytes1, 16);
			SecretKeySpec skey = new SecretKeySpec(bytes2, "AES");
			// AES/ECB/PKCS5Padding
			Cipher cipher = Cipher.getInstance(dbEncryptDecryptConfigService.getCipherInstance());
			cipher.init(Cipher.DECRYPT_MODE, skey);
			byte[] decrypted = cipher.doFinal(decodeBase64(URLDecoder.decode(encodedString, "UTF-8")));
			String base64DecodedString = new String(decrypted);
			log.debug("Base64Decoded String: {}",base64DecodedString);
			return base64DecodedString;
		} catch (NoSuchAlgorithmException | InvalidKeyException | NoSuchPaddingException
				 | IllegalBlockSizeException | BadPaddingException | UnsupportedEncodingException e) {
			throw new DecryptionException("Error while decrypting data", e);
		}
	}

	private static byte[] decodeBase64(String str) {
		return Base64.getDecoder().decode(str);
	}

	private static byte[] encodeBase64(byte[] str) {
		return Base64.getEncoder().encode(str);
	}
	public class DecryptionException extends RuntimeException {
		public DecryptionException(String message, Throwable cause) {
			super(message, cause);
		}
	}
}