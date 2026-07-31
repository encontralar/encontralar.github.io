package com.mafrico.models;

public class Animal {
    private int id;
    private String numero;
    private double peso;
    private int loteId;
    private String dataPesagem;

    // Construtores
    public Animal() {}

    public Animal(int id, String numero, double peso, int loteId, String dataPesagem) {
        this.id = id;
        this.numero = numero;
        this.peso = peso;
        this.loteId = loteId;
        this.dataPesagem = dataPesagem;
    }

    // Getters e Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getNumero() { return numero; }
    public void setNumero(String numero) { this.numero = numero; }

    public double getPeso() { return peso; }
    public void setPeso(double peso) { this.peso = peso; }

    public int getLoteId() { return loteId; }
    public void setLoteId(int loteId) { this.loteId = loteId; }

    public String getDataPesagem() { return dataPesagem; }
    public void setDataPesagem(String dataPesagem) { this.dataPesagem = dataPesagem; }
}