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
            
            if (usuarioLogado.getUltimoAcesso() != null) {\n                DateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"dd/MM/yyyy HH:mm\");\n                lblDataHora.setText(\"Último acesso: \" + usuarioLogado.getUltimoAcesso().format(formatter));\n            }\n        }\n        \n        configurarMenus();\n    }\n    \n    /**\n     * Configura os menus conforme perfil do usuário\n     */\n    private void configurarMenus() {\n        if (usuarioLogado == null) return;\n        \n        // Configurar visibilidade baseada no perfil\n        switch (usuarioLogado.getPerfil()) {\n            case VISUALIZADOR:\n                menuCadastros.setDisable(true);\n                menuConfiguracao.setDisable(true);\n                break;\n            case OPERADOR:\n                // Operador pode fazer cadastros mas não configurações\n                menuConfiguracao.setDisable(true);\n                break;\n            case ADMINISTRADOR:\n                // Administrador tem acesso total\n                break;\n        }\n    }\n    \n    /**\n     * Abre tela de cadastro de animais\n     */\n    @FXML\n    private void abrirCadastroAnimais() {\n        abrirTela(\"/fxml/frmAnimal.fxml\", \"Cadastro de Animais\");\n    }\n    \n    /**\n     * Abre tela de cadastro de marcas\n     */\n    @FXML\n    private void abrirCadastroMarcas() {\n        abrirTela(\"/fxml/frmMarca.fxml\", \"Cadastro de Marcas\");\n    }\n    \n    /**\n     * Abre tela de cadastro de procedências\n     */\n    @FXML\n    private void abrirCadastroProcedencias() {\n        abrirTela(\"/fxml/frmProcedencia.fxml\", \"Cadastro de Procedências\");\n    }\n    \n    /**\n     * Abre tela de pesagem\n     */\n    @FXML\n    private void abrirPesagem() {\n        abrirTela(\"/fxml/frmPesagem.fxml\", \"Pesagem de Animais\");\n    }\n    \n    /**\n     * Abre tela de configuração da porta serial\n     */\n    @FXML\n    private void abrirConfiguracaoPorta() {\n        abrirTela(\"/fxml/frmConfigPorta.fxml\", \"Configuração da Porta Serial\");\n    }\n    \n    /**\n     * Método genérico para abrir telas\n     */\n    private void abrirTela(String fxmlPath, String titulo) {\n        try {\n            Parent root = FXMLLoader.load(getClass().getResource(fxmlPath));\n            \n            Scene scene = new Scene(root);\n            scene.getStylesheets().add(getClass().getResource(\"/css/frigo.css\").toExternalForm());\n            \n            Stage stage = new Stage();\n            stage.setTitle(titulo);\n            stage.setScene(scene);\n            stage.show();\n            \n        } catch (IOException e) {\n            Alert alert = new Alert(Alert.AlertType.ERROR);\n            alert.setTitle(\"Erro\");\n            alert.setHeaderText(\"Erro ao abrir tela\");\n            alert.setContentText(\"Não foi possível abrir: \" + titulo);\n            alert.showAndWait();\n            e.printStackTrace();\n        }\n    }\n    \n    /**\n     * Realiza logout\n     */\n    @FXML\n    private void logout() {\n        Alert alert = new Alert(Alert.AlertType.CONFIRMATION);\n        alert.setTitle(\"Confirmar Logout\");\n        alert.setHeaderText(\"Deseja sair do sistema?\");\n        alert.setContentText(\"Você será redirecionado para a tela de login.\");\n        \n        if (alert.showAndWait().get() == ButtonType.OK) {\n            try {\n                // Limpar usuário logado\n                LoginController.logout();\n                \n                // Abrir tela de login\n                Parent root = FXMLLoader.load(getClass().getResource(\"/fxml/frmLogin.fxml\"));\n                Scene scene = new Scene(root);\n                scene.getStylesheets().add(getClass().getResource(\"/css/login.css\").toExternalForm());\n                \n                Stage stage = new Stage();\n                stage.setTitle(\"Agropeso Frigorífico - Login\");\n                stage.setScene(scene);\n                stage.setResizable(false);\n                stage.show();\n                \n                // Fechar tela atual\n                Stage currentStage = (Stage) menuBar.getScene().getWindow();\n                currentStage.close();\n                \n            } catch (IOException e) {\n                Alert errorAlert = new Alert(Alert.AlertType.ERROR);\n                errorAlert.setTitle(\"Erro\");\n                errorAlert.setContentText(\"Erro ao realizar logout\");\n                errorAlert.showAndWait();\n                e.printStackTrace();\n            }\n        }\n    }\n    \n    /**\n     * Exibe informações sobre o sistema\n     */\n    @FXML\n    private void exibirSobre() {\n        Alert alert = new Alert(Alert.AlertType.INFORMATION);\n        alert.setTitle(\"Sobre\");\n        alert.setHeaderText(\"Agropeso Frigorífico v1.0.0\");\n        alert.setContentText(\n            \"Sistema de gestão para frigorífico\\n\" +\n            \"Desenvolvido para controle de pesagem e etiquetagem\\n\\n\" +\n            \"© 2025 Agropeso Sistemas\"\n        );\n        alert.showAndWait();\n    }\n}"
