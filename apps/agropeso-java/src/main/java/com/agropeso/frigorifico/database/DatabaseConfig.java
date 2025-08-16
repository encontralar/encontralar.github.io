package com.agropeso.frigorifico.database;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;
import com.agropeso.frigorifico.model.*;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

/**
 * Configuração do banco de dados
 */
public class DatabaseConfig {
    
    private static SessionFactory sessionFactory;
    private static Properties dbProperties;
    
    static {
        loadDatabaseProperties();
    }
    
    /**
     * Carrega propriedades do banco de dados
     */
    private static void loadDatabaseProperties() {
        dbProperties = new Properties();
        try (InputStream input = DatabaseConfig.class.getResourceAsStream("/database.properties")) {
            if (input != null) {
                dbProperties.load(input);
            } else {
                // Propriedades padrão se arquivo não existir
                setDefaultProperties();
            }
        } catch (IOException e) {
            setDefaultProperties();
        }
    }
    
    /**
     * Define propriedades padrão
     */
    private static void setDefaultProperties() {
        dbProperties.setProperty("db.host", "localhost");
        dbProperties.setProperty("db.port", "5432");
        dbProperties.setProperty("db.name", "agropeso");
        dbProperties.setProperty("db.user", "postgres");
        dbProperties.setProperty("db.password", "senha");
    }
    
    /**
     * Inicializa a conexão com o banco de dados
     */
    public static void initialize() {
        try {
            Configuration configuration = new Configuration();
            
            // Configurações do banco
            String url = String.format("jdbc:postgresql://%s:%s/%s",
                    dbProperties.getProperty("db.host"),
                    dbProperties.getProperty("db.port"),
                    dbProperties.getProperty("db.name"));
            
            configuration.setProperty("hibernate.connection.driver_class", "org.postgresql.Driver");
            configuration.setProperty("hibernate.connection.url", url);
            configuration.setProperty("hibernate.connection.username", dbProperties.getProperty("db.user"));
            configuration.setProperty("hibernate.connection.password", dbProperties.getProperty("db.password"));
            
            // Configurações do Hibernate
            configuration.setProperty("hibernate.dialect", "org.hibernate.dialect.PostgreSQLDialect");
            configuration.setProperty("hibernate.hbm2ddl.auto", "update");
            configuration.setProperty("hibernate.show_sql", "false");
            configuration.setProperty("hibernate.format_sql", "true");
            
            // Pool de conexões
            configuration.setProperty("hibernate.connection.pool_size", "10");
            configuration.setProperty("hibernate.connection.autocommit", "false");
            
            // Adicionar entidades
            configuration.addAnnotatedClass(Animal.class);
            configuration.addAnnotatedClass(Marca.class);
            configuration.addAnnotatedClass(Procedencia.class);
            configuration.addAnnotatedClass(Usuario.class);
            
            sessionFactory = configuration.buildSessionFactory();
            
            System.out.println("Conexão com banco de dados estabelecida com sucesso!");
            
        } catch (Exception e) {
            System.err.println("Erro ao conectar com banco de dados: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
    /**
     * Retorna a SessionFactory
     */
    public static SessionFactory getSessionFactory() {
        if (sessionFactory == null) {
            initialize();
        }
        return sessionFactory;
    }
    
    /**
     * Fecha a conexão com o banco
     */
    public static void close() {
        if (sessionFactory != null && !sessionFactory.isClosed()) {
            sessionFactory.close();
            System.out.println("Conexão com banco de dados encerrada.");
        }
    }
    
    /**
     * Verifica se a conexão está ativa
     */
    public static boolean isConnected() {
        return sessionFactory != null && !sessionFactory.isClosed();
    }
}
