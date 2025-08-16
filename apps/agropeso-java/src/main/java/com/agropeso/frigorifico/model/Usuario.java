package com.agropeso.frigorifico.model;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * Entidade Usuario
 */
@Entity
@Table(name = "usuarios")
public class Usuario {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "login", nullable = false, unique = true)
    private String login;
    
    @Column(name = "senha", nullable = false)
    private String senha;
    
    @Column(name = "nome", nullable = false)
    private String nome;
    
    @Column(name = "email")
    private String email;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "perfil")
    private PerfilUsuario perfil;
    
    @Column(name = "ativo")
    private Boolean ativo = true;
    
    @Column(name = "data_criacao")
    private LocalDateTime dataCriacao;
    
    @Column(name = "ultimo_acesso")
    private LocalDateTime ultimoAcesso;
    
    public enum PerfilUsuario {
        ADMINISTRADOR, OPERADOR, VISUALIZADOR
    }
    
    // Construtores
    public Usuario() {
        this.dataCriacao = LocalDateTime.now();
    }
    
    public Usuario(String login, String senha, String nome, PerfilUsuario perfil) {
        this();
        this.login = login;
        this.senha = senha;
        this.nome = nome;
        this.perfil = perfil;
    }
    
    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }
    
    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }
    
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public PerfilUsuario getPerfil() { return perfil; }
    public void setPerfil(PerfilUsuario perfil) { this.perfil = perfil; }
    
    public Boolean getAtivo() { return ativo; }
    public void setAtivo(Boolean ativo) { this.ativo = ativo; }
    
    public LocalDateTime getDataCriacao() { return dataCriacao; }
    public void setDataCriacao(LocalDateTime dataCriacao) { this.dataCriacao = dataCriacao; }
    
    public LocalDateTime getUltimoAcesso() { return ultimoAcesso; }
    public void setUltimoAcesso(LocalDateTime ultimoAcesso) { this.ultimoAcesso = ultimoAcesso; }
    
    @Override
    public String toString() {
        return nome + " (" + login + ")";
    }
}
