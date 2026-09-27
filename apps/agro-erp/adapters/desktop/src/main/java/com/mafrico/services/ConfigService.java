package com.mafrico.services;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

public class ConfigService {
    private static Properties properties;

    static {
        properties = new Properties();
        try (InputStream input = ConfigService.class.getClassLoader().getResourceAsStream("application.properties")) {
            if (input != null) {
                properties.load(input);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    public static String getProperty(String key) {
        return properties.getProperty(key);
    }

    public static String getDbUrl() {
        return getProperty("db.url");
    }

    public static String getSerialPort() {
        return getProperty("serial.port");
    }

    public static int getSerialBaudrate() {
        return Integer.parseInt(getProperty("serial.baudrate"));
    }

    public static String getLoginUsuario() {
        return getProperty("login.usuario");
    }

    public static String getLoginSenha() {
        return getProperty("login.senha");
    }
}