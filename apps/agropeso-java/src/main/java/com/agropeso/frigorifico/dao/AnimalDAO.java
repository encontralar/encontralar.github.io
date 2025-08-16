package com.agropeso.frigorifico.dao;

import com.agropeso.frigorifico.model.Animal;
import com.agropeso.frigorifico.database.DatabaseConfig;
import org.hibernate.Session;
import org.hibernate.query.Query;

import java.time.LocalDateTime;
import java.util.List;

/**
 * DAO para Animal
 */
public class AnimalDAO extends GenericDAO<Animal> {
    
    public AnimalDAO() {
        super(Animal.class);
    }
    
    /**
     * Busca animal por número
     */
    public Animal findByNumero(String numeroAnimal) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Animal> query = session.createQuery(
                "FROM Animal WHERE numeroAnimal = :numero", 
                Animal.class
            );
            query.setParameter("numero", numeroAnimal);
            return query.uniqueResult();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar animal por número", e);
        }
    }
    
    /**
     * Busca animais por marca
     */
    public List<Animal> findByMarca(Long marcaId) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Animal> query = session.createQuery(
                "FROM Animal WHERE marca.id = :marcaId AND ativo = true", 
                Animal.class
            );
            query.setParameter("marcaId", marcaId);
            return query.list();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar animais por marca", e);
        }
    }
    
    /**
     * Busca animais por procedência
     */
    public List<Animal> findByProcedencia(Long procedenciaId) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Animal> query = session.createQuery(
                "FROM Animal WHERE procedencia.id = :procedenciaId AND ativo = true", 
                Animal.class
            );
            query.setParameter("procedenciaId", procedenciaId);
            return query.list();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar animais por procedência", e);
        }
    }
    
    /**
     * Busca animais pesados em período
     */
    public List<Animal> findByPeriodo(LocalDateTime dataInicio, LocalDateTime dataFim) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Animal> query = session.createQuery(
                "FROM Animal WHERE dataPesagem BETWEEN :inicio AND :fim AND ativo = true ORDER BY dataPesagem DESC", 
                Animal.class
            );
            query.setParameter("inicio", dataInicio);
            query.setParameter("fim", dataFim);
            return query.list();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar animais por período", e);
        }
    }
    
    /**
     * Busca animais sem pesagem
     */
    public List<Animal> findSemPesagem() {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Animal> query = session.createQuery(
                "FROM Animal WHERE peso IS NULL AND ativo = true", 
                Animal.class
            );
            return query.list();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar animais sem pesagem", e);
        }
    }
    
    /**
     * Soma total de peso por período
     */
    public Double getTotalPesoPeriodo(LocalDateTime dataInicio, LocalDateTime dataFim) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Double> query = session.createQuery(
                "SELECT SUM(peso) FROM Animal WHERE dataPesagem BETWEEN :inicio AND :fim AND peso IS NOT NULL", 
                Double.class
            );
            query.setParameter("inicio", dataInicio);
            query.setParameter("fim", dataFim);
            Double result = query.uniqueResult();
            return result != null ? result : 0.0;
        } catch (Exception e) {
            throw new RuntimeException("Erro ao calcular total de peso", e);
        }
    }
}
