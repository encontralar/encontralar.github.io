package com.agropeso.frigorifico.dao;

import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.Query;
import com.agropeso.frigorifico.database.DatabaseConfig;

import java.util.List;

/**
 * DAO Genérico com operações básicas
 */
public abstract class GenericDAO<T> {
    
    private final Class<T> entityClass;
    
    public GenericDAO(Class<T> entityClass) {
        this.entityClass = entityClass;
    }
    
    /**
     * Salva uma entidade
     */
    public T save(T entity) {
        Transaction transaction = null;
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            session.saveOrUpdate(entity);
            transaction.commit();
            return entity;
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw new RuntimeException("Erro ao salvar entidade", e);
        }
    }
    
    /**
     * Busca entidade por ID
     */
    public T findById(Long id) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            return session.get(entityClass, id);
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar entidade por ID", e);
        }
    }
    
    /**
     * Lista todas as entidades
     */
    public List<T> findAll() {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<T> query = session.createQuery("FROM " + entityClass.getSimpleName(), entityClass);
            return query.list();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao listar entidades", e);
        }
    }
    
    /**
     * Lista entidades ativas
     */
    public List<T> findAllActive() {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<T> query = session.createQuery(
                "FROM " + entityClass.getSimpleName() + " WHERE ativo = true", 
                entityClass
            );
            return query.list();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao listar entidades ativas", e);
        }
    }
    
    /**
     * Remove uma entidade
     */
    public void delete(T entity) {
        Transaction transaction = null;
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            session.delete(entity);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            throw new RuntimeException("Erro ao remover entidade", e);
        }
    }
    
    /**
     * Remove entidade por ID
     */
    public void deleteById(Long id) {
        T entity = findById(id);
        if (entity != null) {
            delete(entity);
        }
    }
    
    /**
     * Conta total de registros
     */
    public Long count() {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Long> query = session.createQuery(
                "SELECT COUNT(*) FROM " + entityClass.getSimpleName(), 
                Long.class
            );
            return query.uniqueResult();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao contar entidades", e);
        }
    }
}
