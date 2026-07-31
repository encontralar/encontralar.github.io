package com.mafrico.controllers;

import com.mafrico.models.Lote;
import com.mafrico.services.DatabaseService;
import javafx.fxml.FXML;
import javafx.scene.control.Button;
import javafx.scene.control.TextField;
import javafx.stage.Stage;

import java.time.LocalDate;

public class LoteController {

    @FXML private TextField nomeLoteField;
    @FXML private Button salvarLoteButton;

    private DatabaseService databaseService;

    @FXML
    public void initialize() {
        databaseService = new DatabaseService();
    }

    @FXML
    private void salvarLote() {
        String nome = nomeLoteField.getText();
        if (nome.isEmpty()) {
            // Mostrar erro
            return;
        }

        Lote lote = new Lote();
        lote.setNome(nome);
        lote.setDataCriacao(LocalDate.now().toString());

        databaseService.salvarLote(lote);

        // Fechar a janela
        Stage stage = (Stage) salvarLoteButton.getScene().getWindow();
        stage.close();
    }
}