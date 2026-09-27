package com.agropeso.frigorifico.model;

import javax.persistence.*;
import java.time.LocalDateTime;

/**
 * Entidade Animal
 */
@Entity
@Table(name = "animais")
public class Animal {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "numero_animal", nullable = false, unique = true)
    private String numeroAnimal;
    
    @ManyToOne
    @JoinColumn(name = "marca_id")
    private Marca marca;
    
    @ManyToOne
    @JoinColumn(name = "procedencia_id")
    private Procedencia procedencia;
    
    @Column(name = "peso")
    private Double peso;
    
    @Column(name = "data_pesagem")
    private LocalDateTime dataPesagem;
    
    @Column(name = "observacoes")
    private String observacoes;
    
    @Column(name = "ativo")
    private Boolean ativo = true;
    
    // Construtores
    public Animal() {}
    
    public Animal(String numeroAnimal, Marca marca, Procedencia procedencia) {
        this.numeroAnimal = numeroAnimal;
        this.marca = marca;
        this.procedencia = procedencia;
        this.dataPesagem = LocalDateTime.now();
    }
    
    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNumeroAnimal() { return numeroAnimal; }
    public void setNumeroAnimal(String numeroAnimal) { this.numeroAnimal = numeroAnimal; }
    
    public Marca getMarca() { return marca; }
    public void setMarca(Marca marca) { this.marca = marca; }
    
    public Procedencia getProcedencia() { return procedencia; }
    public void setProcedencia(Procedencia procedencia) { this.procedencia = procedencia; }
    
    public Double getPeso() { return peso; }
    public void setPeso(Double peso) { this.peso = peso; }
    
    public LocalDateTime getDataPesagem() { return dataPesagem; }
    public void setDataPesagem(LocalDateTime dataPesagem) { this.dataPesagem = dataPesagem; }
    
    public String getObservacoes() { return observacoes; }
    public void setObservacoes(String observacoes) { this.observacoes = observacoes; }
    
    public Boolean getAtivo() { return ativo; }
    public void setAtivo(Boolean ativo) { this.ativo = ativo; }
    
    @Override
    public String toString() {
        return "Animal{" +
                "id=" + id +
                ", numeroAnimal='" + numeroAnimal + '\'' +
                ", peso=" + peso +
                ", dataPesagem=" + dataPesagem +
                '}';
    }
}
