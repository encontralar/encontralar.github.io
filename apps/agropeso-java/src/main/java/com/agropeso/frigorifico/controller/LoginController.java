package com.agropeso.frigorifico.controller;

import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.fxml.Initializable;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.stage.Stage;
import com.agropeso.frigorifico.dao.UsuarioDAO;
import com.agropeso.frigorifico.model.Usuario;

import java.io.IOException;
import java.net.URL;
import java.util.ResourceBundle;

/**
 * Controlador da tela de login
 */
public class LoginController implements Initializable {
    
    @FXML private TextField txtLogin;
    @FXML private PasswordField txtSenha;
    @FXML private Button btnEntrar;
    @FXML private Label lblMensagem;
    
    private UsuarioDAO usuarioDAO;
    private static Usuario usuarioLogado;
    
    @Override
    public void initialize(URL location, ResourceBundle resources) {
        usuarioDAO = new UsuarioDAO();
        
        // Configurar evento do botão
        btnEntrar.setOnAction(event -> autenticar());
        
        // Permitir login com Enter
        txtSenha.setOnAction(event -> autenticar());
    }
    
    /**
     * Realiza autenticação do usuário
     */
    @FXML
    private void autenticar() {
        String login = txtLogin.getText().trim();
        String senha = txtSenha.getText();
        
        if (login.isEmpty() || senha.isEmpty()) {
            exibirMensagem("Preencha login e senha", Alert.AlertType.WARNING);
            return;
        }
        
        try {
            Usuario usuario = usuarioDAO.autenticar(login, senha);
            
            if (usuario != null) {
                usuarioLogado = usuario;
                abrirTelaPrincipal();
            } else {
                exibirMensagem("Login ou senha inválidos", Alert.AlertType.ERROR);
                txtSenha.clear();
                txtLogin.requestFocus();
            }
            
        } catch (Exception e) {
            exibirMensagem("Erro ao conectar com banco de dados", Alert.AlertType.ERROR);
            e.printStackTrace();
        }
    }
    
    /**
     * Abre a tela principal
     */
    private void abrirTelaPrincipal() {
        try {
            Parent root = FXMLLoader.load(getClass().getResource("/fxml/frmMain.fxml"));
            
            Scene scene = new Scene(root);
            scene.getStylesheets().add(getClass().getResource("/css/frigo.css").toExternalForm());
            
            Stage stage = new Stage();
            stage.setTitle("Agropeso Frigorífico - " + usuarioLogado.getNome());
            stage.setScene(scene);
            stage.setMaximized(true);
            stage.show();
            
            // Fechar tela de login
            Stage loginStage = (Stage) btnEntrar.getScene().getWindow();
            loginStage.close();
            
        } catch (IOException e) {
            exibirMensagem("Erro ao abrir tela principal", Alert.AlertType.ERROR);
            e.printStackTrace();
        }
    }
    
    /**
     * Exibe mensagem para o usuário
     */
    private void exibirMensagem(String mensagem, Alert.AlertType tipo) {
        Alert alert = new Alert(tipo);
        alert.setTitle("Agropeso Frigorífico");
        alert.setHeaderText(null);
        alert.setContentText(mensagem);
        alert.showAndWait();
    }
    
    /**
     * Retorna o usuário logado
     */
    public static Usuario getUsuarioLogado() {
        return usuarioLogado;
    }
    
    /**
     * Define o usuário logado
     */
    public static void setUsuarioLogado(Usuario usuario) {
        usuarioLogado = usuario;
    }
    
    /**
     * Realiza logout
     */
    public static void logout() {
        usuarioLogado = null;
    }
}
