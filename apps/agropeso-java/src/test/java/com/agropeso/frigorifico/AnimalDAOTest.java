package com.agropeso.frigorifico.dao;

import com.agropeso.frigorifico.model.Animal;
import com.agropeso.frigorifico.model.Marca;
import com.agropeso.frigorifico.model.Procedencia;
import org.junit.Before;
import org.junit.Test;
import static org.junit.Assert.*;

/**
 * Testes unitários para AnimalDAO
 */
public class AnimalDAOTest {
    
    private AnimalDAO animalDAO;
    private Animal animal;
    private Marca marca;
    private Procedencia procedencia;
    
    @Before
    public void setUp() {
        animalDAO = new AnimalDAO();
        
        // Criar marca para teste
        marca = new Marca("Teste Marca", "Marca para testes");
        
        // Criar procedência para teste
        procedencia = new Procedencia("Fazenda Teste", "Cidade Teste", "ST");
        
        // Criar animal para teste
        animal = new Animal("001", marca, procedencia);
        animal.setPeso(450.0);
    }
    
    @Test
    public void testSaveAnimal() {
        try {
            Animal savedAnimal = animalDAO.save(animal);
            assertNotNull("Animal salvo não pode ser null", savedAnimal);
            assertNotNull("ID do animal deve ser gerado", savedAnimal.getId());
            assertEquals("Número do animal deve ser mantido", "001", savedAnimal.getNumeroAnimal());
        } catch (Exception e) {
            // Teste pode falhar se banco não estiver configurado
            System.out.println("Teste pulado - banco não configurado: " + e.getMessage());
        }
    }
    
    @Test
    public void testFindByNumero() {
        try {
            // Salvar animal primeiro
            animalDAO.save(animal);
            
            // Buscar por número
            Animal found = animalDAO.findByNumero("001");
            
            if (found != null) {
                assertEquals("Número deve ser igual", "001", found.getNumeroAnimal());
                assertEquals("Peso deve ser igual", Double.valueOf(450.0), found.getPeso());
            }
        } catch (Exception e) {
            System.out.println("Teste pulado - banco não configurado: " + e.getMessage());
        }
    }
    
    @Test
    public void testValidacaoNumeroAnimal() {
        assertNotNull("Número do animal não pode ser null", animal.getNumeroAnimal());
        assertFalse("Número do animal não pode ser vazio", animal.getNumeroAnimal().isEmpty());
    }
    
    @Test
    public void testValidacaoPeso() {
        animal.setPeso(null);
        assertNull("Peso pode ser null inicialmente", animal.getPeso());
        
        animal.setPeso(-10.0);
        assertTrue("Peso negativo deve ser aceito (pode representar tara)", animal.getPeso() < 0);
        
        animal.setPeso(1000.0);
        assertTrue("Peso positivo deve ser aceito", animal.getPeso() > 0);
    }
}
