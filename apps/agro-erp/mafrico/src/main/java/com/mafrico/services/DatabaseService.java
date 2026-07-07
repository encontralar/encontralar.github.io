import com.mafrico.services.ConfigService;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

public class DatabaseService {
    private static final Logger logger = Logger.getLogger(DatabaseService.class.getName());
    private static final String URL = ConfigService.getDbUrl();

    /**
     * Obtém uma conexão com o banco de dados.
     * @return Connection objeto de conexão
     * @throws SQLException se houver erro na conexão
     */
    public Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL);
    }

    /**
     * Cria as tabelas necessárias no banco de dados se não existirem.
     */
    public void criarTabelas() {
        logger.info("Criando tabelas no banco de dados.");
        String sqlAnimais = """
            CREATE TABLE IF NOT EXISTS animais (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                numero TEXT NOT NULL,
                peso REAL,
                lote_id INTEGER,
                data_pesagem TEXT,
                FOREIGN KEY (lote_id) REFERENCES lotes(id)
            );
            """;

        String sqlLotes = """
            CREATE TABLE IF NOT EXISTS lotes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                data_criacao TEXT
            );
            """;

        try (Connection conn = getConnection();
             Statement stmt = conn.createStatement()) {
            stmt.execute(sqlAnimais);
            stmt.execute(sqlLotes);
            logger.info("Tabelas criadas com sucesso.");
        } catch (SQLException e) {
            logger.log(Level.SEVERE, "Erro ao criar tabelas: " + e.getMessage(), e);
        }
    }

    // Métodos para CRUD de Animais e Lotes
    public void salvarAnimal(Animal animal) {
        String sql = "INSERT INTO animais (numero, peso, lote_id, data_pesagem) VALUES (?, ?, ?, ?)";

        try (Connection conn = getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, animal.getNumero());
            pstmt.setDouble(2, animal.getPeso());
            pstmt.setInt(3, animal.getLoteId());
            pstmt.setString(4, animal.getDataPesagem());
            pstmt.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    public List<Animal> buscarAnimaisPorLote(int loteId) {
        List<Animal> animais = new ArrayList<>();
        String sql = "SELECT * FROM animais WHERE lote_id = ?";

        try (Connection conn = getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, loteId);
            ResultSet rs = pstmt.executeQuery();

            while (rs.next()) {
                Animal animal = new Animal(
                    rs.getInt("id"),
                    rs.getString("numero"),
                    rs.getDouble("peso"),
                    rs.getInt("lote_id"),
                    rs.getString("data_pesagem")
                );
                animais.add(animal);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }

        return animais;
    }

    public void salvarLote(Lote lote) {
        String sql = "INSERT INTO lotes (nome, data_criacao) VALUES (?, ?)";

        try (Connection conn = getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, lote.getNome());
            pstmt.setString(2, lote.getDataCriacao());
            pstmt.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    public List<Lote> buscarTodosLotes() {
        List<Lote> lotes = new ArrayList<>();
        String sql = "SELECT * FROM lotes";

        try (Connection conn = getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            ResultSet rs = pstmt.executeQuery();

            while (rs.next()) {
                Lote lote = new Lote(
                    rs.getInt("id"),
                    rs.getString("nome"),
                    rs.getString("data_criacao")
                );
                lotes.add(lote);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }

        return lotes;
    }
}