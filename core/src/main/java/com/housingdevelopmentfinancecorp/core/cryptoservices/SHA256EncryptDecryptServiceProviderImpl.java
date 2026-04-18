package com.housingdevelopmentfinancecorp.core.cryptoservices;

import java.nio.charset.StandardCharsets;
import java.security.InvalidAlgorithmParameterException;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.security.spec.KeySpec;
import java.util.Base64;
import java.util.Collections;
import java.util.Map;
import java.util.Objects;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.SecretKey;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.PBEKeySpec;
import javax.crypto.spec.SecretKeySpec;
import org.apache.commons.codec.DecoderException;
import org.apache.commons.codec.binary.Hex;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Reference;

import com.housingdevelopmentfinancecorp.core.config.EncryptDecryptConfigService;
import com.housingdevelopmentfinancecorp.core.constants.Literals;
import com.housingdevelopmentfinancecorp.core.factory.services.EncrypDecryptService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Component(service = EncrypDecryptService.class, immediate = true, property = {
		Literals.SERVICE_NAME + "=" + Literals.EncryptDecryptConstants.AES_SHA256 })
public class SHA256EncryptDecryptServiceProviderImpl implements EncrypDecryptService {

	@Reference
	EncryptDecryptConfigService encryptDecryptConfigService;
	private static final Logger log= LoggerFactory.getLogger(SHA256EncryptDecryptServiceProviderImpl.class);
	private static final String KEY_SIZE = "keySize";
	private static final String ITERATION_COUNT = "iterationCount";
	private static final String IV = "iv";
	private static final String SALT = "salt";
	private static final String KEY_PHRASE = "keyPhrase";
	private static final String CIPH_TEXT = "cipherText";
	private int keySize;
	private int iterationCount;
	private Cipher cipher;
	private Random random = new Random();
	public static byte[] base64(String str) {
		return Base64.getDecoder().decode(str);
	}

	public static byte[] hex(String str) {
		try {
			return Hex.decodeHex(str.toCharArray());
		} catch (DecoderException e) {
			throw new IllegalStateException(e);
		}
	}

	private Map<String, String> getDefaultConfig() {
		Map<String, String> configMap = new ConcurrentHashMap<>();
		configMap.put(KEY_SIZE, "128");
		configMap.put(ITERATION_COUNT, "1000");
		configMap.put(IV, getRandHex(128 / 4));
		configMap.put(SALT, getRandHex(128 / 4));
		configMap.put(KEY_PHRASE, encryptDecryptConfigService.getSecretKey());
		return configMap;
	}

	private Map<String, String> extractConfig(String encodedString) {
		if (Objects.nonNull(encodedString)) {
			String decodedString = new String(Base64.getDecoder().decode(encodedString.getBytes()));
			String[] decodedStringArr = decodedString.split("::");
			if (decodedStringArr.length == 5) {
				Map<String, String> configMap = new ConcurrentHashMap<>();
				configMap.put(KEY_SIZE, decodedStringArr[0]);
				configMap.put(ITERATION_COUNT, decodedStringArr[1]);
				configMap.put(IV, decodedStringArr[2]);
				configMap.put(SALT, decodedStringArr[3]);
				configMap.put(KEY_PHRASE, getDefaultConfig().get(KEY_PHRASE));
				configMap.put(CIPH_TEXT, decodedStringArr[4]);
				return configMap;
			}
		}
		return Collections.EMPTY_MAP;
	}

	private static String makeBase64String(Map<String, String> configMap, String cipherText) {
		String encString = (configMap.get(KEY_SIZE) + "::" + configMap.get(ITERATION_COUNT) + "::" + configMap.get(IV)
				+ "::" + configMap.get(SALT) + "::" + cipherText);
		return Base64.getEncoder().encodeToString(encString.getBytes());
	}

	@Override
	public String encryptData(String data) {
		Map<String, String> configMap = getDefaultConfig();
		this.keySize = Integer.parseInt(configMap.get(KEY_SIZE));
		this.iterationCount = Integer.parseInt(configMap.get(ITERATION_COUNT));
		try {
			cipher = Cipher.getInstance(encryptDecryptConfigService.getCipherInstance());
		} catch (NoSuchAlgorithmException | NoSuchPaddingException e) {
			throw fail(e);
		}
		String encryptedData = encrypt(configMap.get(SALT), configMap.get(IV), configMap.get(KEY_PHRASE), data);
		return makeBase64String(configMap, encryptedData);
	}

	@Override
	public String decryptData(String encodedString) {
		Map<String, String> configMap = extractConfig(encodedString);
		this.keySize = Integer.parseInt(configMap.get(KEY_SIZE));
		this.iterationCount = Integer.parseInt(configMap.get(ITERATION_COUNT));
		try {
			cipher = Cipher.getInstance(encryptDecryptConfigService.getCipherInstance());
		} catch (NoSuchAlgorithmException | NoSuchPaddingException e) {
			throw fail(e);
		}
		String decryptedString = decryptData(configMap.get(SALT), configMap.get(IV), configMap.get(KEY_PHRASE),
				configMap.get(CIPH_TEXT));
		return decryptedString;
	}

	public String decryptData(String salt, String iv, String passphrase, String ciphertext) {
		try {
			SecretKey key = generateKey(salt, passphrase);
			byte[] decrypted = doFinal(Cipher.DECRYPT_MODE, key, iv, base64(ciphertext));
			return new String(decrypted, StandardCharsets.UTF_8);
		} catch (RuntimeException e) {
			return null;
		}
	}

	public String encrypt(String salt, String iv, String passphrase, String plainText) {
		try {
			SecretKey key = generateKey(salt, passphrase);
			byte[] encrypted = doFinal(Cipher.ENCRYPT_MODE, key, iv, plainText.getBytes());
			return new String(Base64.getEncoder().encode(encrypted), StandardCharsets.UTF_8);
		} catch (RuntimeException e) {
			return null;
		}
	}

	private byte[] doFinal(int encryptMode, SecretKey key, String iv, byte[] bytes) {
		try {
			cipher.init(encryptMode, key, new IvParameterSpec(hex(iv)));
			return cipher.doFinal(bytes);
		} catch (InvalidKeyException | InvalidAlgorithmParameterException | IllegalBlockSizeException
				| BadPaddingException e) {
			return null;
		}
	}

	private SecretKey generateKey(String salt, String passphrase) {
		try {
			SecretKeyFactory factory = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256");
			KeySpec spec = new PBEKeySpec(passphrase.toCharArray(), hex(salt), iterationCount, keySize);
			SecretKey key = new SecretKeySpec(factory.generateSecret(spec).getEncoded(), "AES");
			log.debug("SecretKey :{}",key);
			return key;
		} catch (NoSuchAlgorithmException | InvalidKeySpecException e) {
			return null;
		}
	}

	private IllegalStateException fail(Exception e) {
		return new IllegalStateException("An error occurred", e);
	}

	public String getRandHex(int count) {
		StringBuffer sb = new StringBuffer();

		while (sb.length() < count) {
			sb.append(Integer.toHexString(this.random.nextInt()));
		}

		return sb.toString().substring(0, count);
	}
}