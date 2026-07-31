package com.mafrico.utils;

/**
 * Utilitários para validações comuns no sistema.
 */
public class ValidationUtils {

    /**
     * Valida se uma string não é nula ou vazia.
     * @param str string a validar
     * @return true se válida
     */
    public static boolean isNotEmpty(String str) {
        return str != null && !str.trim().isEmpty();
    }

    /**
     * Valida se um número é positivo.
     * @param number número a validar
     * @return true se positivo
     */
    public static boolean isPositive(double number) {
        return number > 0;
    }
}