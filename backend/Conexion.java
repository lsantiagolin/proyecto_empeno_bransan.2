import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Conexion {
    
    // 1. Datos de la base de datos (El "Mapa")
    private static final String URL = "jdbc:mysql://localhost:3306/sistema_financiero";
    private static final String USER = "root";
    private static final String PASSWORD = "root2025#"; // <--- CAMBIA ESTO SI ES NECESARIO

    // 2. Método para conectar (El "Puente")
    public static Connection conectar() {
        Connection conexion = null;
        try {
            // Intentamos abrir la puerta...
            conexion = DriverManager.getConnection(URL, USER, PASSWORD);
            System.out.println("✅ ¡Conexión exitosa a la base de datos!");
        } catch (SQLException e) {
            System.out.println("❌ Error crítico: " + e.getMessage());
        }
        return conexion;
    }

    // 3. Prueba rápida (Solo para ver si funciona hoy)
    public static void main(String[] args) {
        conectar();
    }
}