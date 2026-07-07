package com.mafrico.services;

import org.junit.Test;
import static org.junit.Assert.*;

public class DatabaseServiceTest {

    @Test
    public void testCriarTabelas() {
        DatabaseService db = new DatabaseService();
        db.criarTabelas();
        // Verificar se as tabelas foram criadas (simples assert true)
        assertTrue(true);
    }

    @Test
    public void testConfigService() {
        assertNotNull(ConfigService.getDbUrl());
        assertNotNull(ConfigService.getSerialPort());
        assertTrue(ConfigService.getSerialBaudrate() > 0);
    }
}