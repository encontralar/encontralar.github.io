package com.agropeso.frigorifico;

import javafx.application.Application;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.stage.Stage;
import com.agropeso.frigorifico.database.DatabaseConfig;

/**
 * Classe principal da aplicação Agropeso Frigorífico
 */
public class Main extends Application {
    
    @Override
    public void start(Stage primaryStage) throws Exception {
        // Inicializar conexão com banco de dados
        DatabaseConfig.initialize();
        
        // Carregar tela de login
        Parent root = FXMLLoader.load(getClass().getResource("/fxml/frmLogin.fxml"));
        
        Scene scene = new Scene(root);
        scene.getStylesheets().add(getClass().getResource("/css/login.css").toExternalForm());
        
        primaryStage.setTitle("Agropeso Frigorífico - Sistema de Gestão");
        primaryStage.setScene(scene);
        primaryStage.setResizable(false);
        primaryStage.show();
    }
    
    @Override
    public void stop() throws Exception {
        // Fechar conexões ao encerrar aplicação
        DatabaseConfig.close();
        super.stop();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
