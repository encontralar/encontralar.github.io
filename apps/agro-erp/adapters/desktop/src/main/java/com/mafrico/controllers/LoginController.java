import com.mafrico.services.ConfigService;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.scene.Parent;
import javafx.scene.Scene;
import javafx.scene.control.Alert;
import javafx.scene.control.Button;
import javafx.scene.control.PasswordField;
import javafx.scene.control.TextField;
import javafx.stage.Stage;

    @FXML private TextField usuarioField;
    @FXML private PasswordField senhaField;
    @FXML private Button loginButton;

    @FXML
    private void fazerLogin() {
        String usuario = usuarioField.getText();
        String senha = senhaField.getText();

        // Validação usando configurações
        if (ConfigService.getLoginUsuario().equals(usuario) && ConfigService.getLoginSenha().equals(senha)) {
            try {
                // Carregar a tela de pesagem
                FXMLLoader loader = new FXMLLoader(getClass().getResource("/fxml/pesagem.fxml"));
                Parent pesagemRoot = loader.load();

                // Obter o stage atual
                Stage stage = (Stage) loginButton.getScene().getWindow();
                stage.setScene(new Scene(pesagemRoot));
                stage.setTitle("Sistema de Pesagem - Mafrico");
            } catch (Exception e) {
                e.printStackTrace();
            }
        } else {
            // Mostrar erro
            Alert alert = new Alert(Alert.AlertType.ERROR);
            alert.setTitle("Erro de Login");
            alert.setHeaderText(null);
            alert.setContentText("Usuário ou senha inválidos");
            alert.showAndWait();
        }
    }
}