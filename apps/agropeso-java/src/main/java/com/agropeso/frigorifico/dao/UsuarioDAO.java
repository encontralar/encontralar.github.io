package com.agropeso.frigorifico.dao;

import com.agropeso.frigorifico.model.Usuario;
import com.agropeso.frigorifico.database.DatabaseConfig;
import org.hibernate.Session;
import org.hibernate.query.Query;

import java.time.LocalDateTime;

/**
 * DAO para Usuario
 */
public class UsuarioDAO extends GenericDAO<Usuario> {
    
    public UsuarioDAO() {
        super(Usuario.class);
    }
    
    /**
     * Busca usuário por login
     */
    public Usuario findByLogin(String login) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Usuario> query = session.createQuery(
                "FROM Usuario WHERE login = :login AND ativo = true", 
                Usuario.class
            );
            query.setParameter("login", login);
            return query.uniqueResult();
        } catch (Exception e) {
            throw new RuntimeException("Erro ao buscar usuário por login", e);
        }
    }
    
    /**
     * Autentica usuário
     */
    public Usuario autenticar(String login, String senha) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Usuario> query = session.createQuery(
                "FROM Usuario WHERE login = :login AND senha = :senha AND ativo = true", 
                Usuario.class
            );
            query.setParameter("login", login);
            query.setParameter("senha", senha);
            
            Usuario usuario = query.uniqueResult();
            
            if (usuario != null) {
                // Atualizar último acesso
                usuario.setUltimoAcesso(LocalDateTime.now());
                session.beginTransaction();
                session.update(usuario);
                session.getTransaction().commit();
            }
            
            return usuario;
        } catch (Exception e) {
            throw new RuntimeException("Erro ao autenticar usuário", e);
        }
    }
    
    /**
     * Verifica se login já existe
     */
    public boolean existeLogin(String login) {
        try (Session session = DatabaseConfig.getSessionFactory().openSession()) {
            Query<Long> query = session.createQuery(
                "SELECT COUNT(*) FROM Usuario WHERE login = :login", 
                Long.class
            );
            query.setParameter("login", login);
            Long count = query.uniqueResult();
            return count != null && count > 0;
        } catch (Exception e) {
            throw new RuntimeException("Erro ao verificar login", e);
        }
    }
}
