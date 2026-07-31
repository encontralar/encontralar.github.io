package com.mafrico.controllers;

import com.mafrico.models.Animal;
import com.mafrico.models.Lote;
import com.mafrico.services.SerialService;
import java.io.FileWriter;
import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import javafx.beans.property.SimpleDoubleProperty;
import javafx.beans.property.SimpleStringProperty;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.fxml.FXML;
import javafx.beans.value.ChangeListener;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.stage.Modality;
import javafx.stage.Stage;

public class PesagemController {

    @FXML private TextField numeroAnimalField;
    @FXML private TextField pesoField;
    @FXML private ComboBox<Lote> loteComboBox;
    @FXML private Button capturarPesoButton;
    @FXML private Button salvarButton;
    @FXML private Button gerenciarLotesButton;
    @FXML private Button gerarRelatorioButton;
    @FXML private TableView<Animal> animaisTable;
    @FXML private TableColumn<Animal, String> numeroColumn;
    @FXML private TableColumn<Animal, Double> pesoColumn;

    private DatabaseService databaseService;
    private ObservableList<Animal> animaisList;
    private SerialService serialService;

    @FXML
    public void initialize() {
        databaseService = new DatabaseService();
        databaseService.criarTabelas();
        serialService = new SerialService();

        animaisList = FXCollections.observableArrayList();
        animaisTable.setItems(animaisList);

        // Configurar colunas da tabela
        numeroColumn.setCellValueFactory(cellData -> new SimpleStringProperty(cellData.getValue().getNumero()));
        pesoColumn.setCellValueFactory(cellData -> new SimpleDoubleProperty(cellData.getValue().getPeso()).asObject());

        // Carregar lotes
        carregarLotes();

        // Listener para recarregar animais quando o lote muda
        loteComboBox.getSelectionModel().selectedItemProperty().addListener((obs, oldLote, newLote) -> {
            if (newLote != null) {
                carregarAnimaisDoLote(newLote.getId());
            }
        });
    }

    private void carregarAnimaisDoLote(int loteId) {
        List<Animal> animais = databaseService.buscarAnimaisPorLote(loteId);
        animaisList.setAll(animais);
    }

    @FXML
    private void capturarPeso() {
        try {
            // Conectar à porta serial usando configurações
            serialService.conectar();
            // Aguardar um pouco para captura
            Thread.sleep(1000);
            String peso = serialService.getPesoCapturado();
            if (!peso.isEmpty()) {
                pesoField.setText(peso);
            } else {
                mostrarAlerta("Erro", "Não foi possível capturar o peso da balança.");
            }
            serialService.desconectar();
        } catch (Exception e) {
            mostrarAlerta("Erro", "Erro ao conectar à balança: " + e.getMessage());
        }
    }

    @FXML
    private void salvarAnimal() {
        String numero = numeroAnimalField.getText();
        String pesoTexto = pesoField.getText();
        Lote loteSelecionado = loteComboBox.getValue();

        if (numero.isEmpty() || pesoTexto.isEmpty() || loteSelecionado == null) {
            mostrarAlerta("Erro", "Preencha todos os campos");
            return;
        }

        try {
            double peso = Double.parseDouble(pesoTexto);

            // Verificar se o número já existe no lote
            List<Animal> animaisExistentes = databaseService.buscarAnimaisPorLote(loteSelecionado.getId());
            boolean numeroExiste = animaisExistentes.stream().anyMatch(a -> a.getNumero().equals(numero));
            if (numeroExiste) {
                mostrarAlerta("Erro", "Número do animal já existe neste lote.");
                return;
            }

            Animal animal = new Animal();
            animal.setNumero(numero);
            animal.setPeso(peso);
            animal.setLoteId(loteSelecionado.getId());
            animal.setDataPesagem(java.time.LocalDate.now().toString());

            databaseService.salvarAnimal(animal);

            // Recarregar tabela se o lote for o selecionado
            Lote loteAtual = loteComboBox.getValue();
            if (loteAtual != null && loteAtual.getId() == loteSelecionado.getId()) {
                carregarAnimaisDoLote(loteAtual.getId());
            }

            limparCampos();

            mostrarAlerta("Sucesso", "Animal salvo com sucesso!");

        } catch (NumberFormatException e) {
            mostrarAlerta("Erro", "Peso deve ser um número válido");
        }
    }

    private void limparCampos() {
        numeroAnimalField.clear();
        pesoField.clear();
    }

    @FXML
    private void gerarRelatorio() {
        Lote loteSelecionado = loteComboBox.getValue();
        if (loteSelecionado == null) {
            mostrarAlerta("Erro", "Selecione um lote para gerar o relatório.");
            return;
        }

        List<Animal> animais = databaseService.buscarAnimaisPorLote(loteSelecionado.getId());
        try (FileWriter writer = new FileWriter("relatorio_lote_" + loteSelecionado.getNome() + ".csv")) {
            writer.write("Número,Peso (kg),Data Pesagem\n");
            for (Animal animal : animais) {
                writer.write(animal.getNumero() + "," + animal.getPeso() + "," + animal.getDataPesagem() + "\n");
            }
            mostrarAlerta("Sucesso", "Relatório gerado: relatorio_lote_" + loteSelecionado.getNome() + ".csv");
        } catch (IOException e) {
            mostrarAlerta("Erro", "Erro ao gerar relatório: " + e.getMessage());
        }
    }
}