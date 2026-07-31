package com.mafrico.utils;

import org.junit.Test;
import static org.junit.Assert.*;

public class ValidationUtilsTest {

    @Test
    public void testIsNotEmpty() {
        assertTrue(ValidationUtils.isNotEmpty("test"));
        assertFalse(ValidationUtils.isNotEmpty(""));
        assertFalse(ValidationUtils.isNotEmpty(null));
    }

    @Test
    public void testIsPositive() {
        assertTrue(ValidationUtils.isPositive(1.0));
        assertFalse(ValidationUtils.isPositive(-1.0));
        assertFalse(ValidationUtils.isPositive(0.0));
    }
}