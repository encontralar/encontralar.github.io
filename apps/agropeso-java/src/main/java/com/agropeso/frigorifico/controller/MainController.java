package com.agropeso.frigorifico.controller;

import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.layout.BorderPane;
import javafx.stage.Stage;
import com.agropeso.frigorifico.model.Usuario;

import java.io.IOException;
import java.net.URL;
import java.time.format.DateTimeFormatter;
import java.util.ResourceBundle;

/**
 * Controlador da tela principal
 */
public class MainController implements Initializable {
    
    @FXML private BorderPane borderPane;
    @FXML private MenuBar menuBar;
    @FXML private Menu menuCadastros;
    @FXML private Menu menuOperacoes;
    @FXML private Menu menuRelatorios;
    @FXML private Menu menuConfiguracao;
    @FXML private Label lblUsuario;
    @FXML private Label lblDataHora;
    
    private Usuario usuarioLogado;
    
    @Override
    public void initialize(URL location, ResourceBundle resources) {
        usuarioLogado = LoginController.getUsuarioLogado();
        
        if (usuarioLogado != null) {
            lblUsuario.setText("Usuário: " + usuarioLogado.getNome() + " (" + usuarioLogado.getPerfil() + ")");
            
            if (usuarioLogado.getUltimoAcesso() != null) {
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
                lblDataHora.setText("Último acesso: " + usuarioLogado.getUltimoAcesso().format(formatter));
            }
        }
        
        configurarMenus();
    }
    
    /**
     * Configura os menus conforme perfil do usuário
     */
    private void configurarMenus() {
        if (usuarioLogado == null) return;
        
        // Configurar visibilidade baseada no perfil
        switch (usuarioLogado.getPerfil()) {
            case VISUALIZADOR:
                menuCadastros.setDisable(true);
                menuConfiguracao.setDisable(true);
                break;
            case OPERADOR:
                // Operador pode fazer cadastros mas não configurações
                menuConfiguracao.setDisable(true);
                break;
            case ADMINISTRADOR:
                // Administrador tem acesso total
                break;
        }
    }
    
    /**
     * Abre tela de cadastro de animais
     */
    @FXML
    private void abrirCadastroAnimais() {
        abrirTela("/fxml/frmAnimal.fxml", "Cadastro de Animais");
    }
    
    /**
     * Abre tela de cadastro de marcas
     */
    @FXML
    private void abrirCadastroMarcas() {
        abrirTela("/fxml/frmMarca.fxml", "Cadastro de Marcas");
    }
    
    /**
     * Abre tela de cadastro de procedências
     */
    @FXML
    private void abrirCadastroProcedencias() {
        abrirTela("/fxml/frmProcedencia.fxml", "Cadastro de Procedências");
    }
    
    /**
     * Abre tela de pesagem
     */
    @FXML
    private void abrirPesagem() {
        abrirTela("/fxml/frmPesagem.fxml", "Pesagem de Animais");
    }
    
    /**
     * Abre tela de configuração da porta serial
     */
    @FXML
    private void abrirConfiguracaoPorta() {
        abrirTela("/fxml/frmConfigPorta.fxml", "Configuração da Porta Serial");
    }
    
    /**
     * Método genérico para abrir telas
     */
    private void abrirTela(String fxmlPath, String titulo) {
        try {
            Parent root = FXMLLoader.load(getClass().getResource(fxmlPath));
            
            Scene scene = new Scene(root);
            scene.getStylesheets().add(getClass().getResource("/css/frigo.css").toExternalForm());
            
            Stage stage = new Stage();
            stage.setTitle(titulo);
            stage.setScene(scene);
            stage.show();
            
        } catch (IOException e) {
            Alert alert = new Alert(Alert.AlertType.ERROR);
            alert.setTitle("Erro");
            alert.setHeaderText("Erro ao abrir tela");
            alert.setContentText("Não foi possível abrir: " + titulo);
            alert.showAndWait();
            e.printStackTrace();
        }
    }
    
    /**
     * Realiza logout
     */
    @FXML
    private void logout() {
        Alert alert = new Alert(Alert.AlertType.CONFIRMATION);
        alert.setTitle("Confirmar Logout");
        alert.setHeaderText("Deseja sair do sistema?");
        alert.setContentText("Você será redirecionado para a tela de login.");
        
        if (alert.showAndWait().get() == ButtonType.OK) {
            try {
                // Limpar usuário logado
                LoginController.logout();
                
                // Abrir tela de login
                Parent root = FXMLLoader.load(getClass().getResource("/fxml/frmLogin.fxml"));
                Scene scene = new Scene(root);
                scene.getStylesheets().add(getClass().getResource("/css/login.css").toExternalForm());
                
                Stage stage = new Stage();
                stage.setTitle("Agropeso Frigorífico - Login");
                stage.setScene(scene);
                stage.setResizable(false);
                stage.show();
                
                // Fechar tela atual
                Stage currentStage = (Stage) menuBar.getScene().getWindow();
                currentStage.close();
                
            } catch (IOException e) {
                Alert errorAlert = new Alert(Alert.AlertType.ERROR);
                errorAlert.setTitle("Erro");
                errorAlert.setContentText("Erro ao realizar logout");
                errorAlert.showAndWait();
                e.printStackTrace();
            }
        }
    }
    
    /**
     * Exibe informações sobre o sistema
     */
    @FXML
    private void exibirSobre() {
        Alert alert = new Alert(Alert.AlertType.INFORMATION);
        alert.setTitle("Sobre");
        alert.setHeaderText("Agropeso Frigorífico v1.0.0");
        alert.setContentText(
            "Sistema de gestão para frigorífico\n" +
            "Desenvolvido para controle de pesagem e etiquetagem\n\n" +
            "© 2025 Agropeso Sistemas"
        );
        alert.showAndWait();
    }
}
