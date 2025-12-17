import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.Scanner;

public class Main { 

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int opcion = 0;

        while (opcion != 5) { // <--- Aumentamos a 5 para tener más opciones
            System.out.println("\n=== 🏦 SISTEMA DE EMPEÑOS PRO ===");
            System.out.println("1. 👤 Ver Clientes");
            System.out.println("2. ➕ Nuevo Cliente");
            System.out.println("3. 💰 Dar Préstamo (Empeñar)");
            System.out.println("4. 📊 VER REPORTE DE PRÉSTAMOS"); // <--- NUEVO
            System.out.println("5. ❌ Salir");
            System.out.print("Elige una opción: ");
            
            if (scanner.hasNextInt()) {
                opcion = scanner.nextInt();
                scanner.nextLine(); 
            } else {
                scanner.next(); 
                continue;
            }

            switch (opcion) {
                case 1: verClientes(); break;
                case 2: registrarCliente(scanner); break;
                case 3: registrarPrestamo(scanner); break;
                case 4: verReportePrestamos(); break; // <--- LLAMADA NUEVA
                case 5: System.out.println("¡Cerrando sistema!"); break;
                default: System.out.println("Opción no válida.");
            }
        }
    }

    // --- 1. VER CLIENTES ---
    public static void verClientes() {
        Connection con = Conexion.conectar();
        if (con == null) return;
        try {
            Statement stmt = con.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM clientes");
            System.out.println("\n--- LISTA DE CLIENTES ---");
            System.out.println("ID | Nombre\t\t| Teléfono");
            while (rs.next()) {
                System.out.println(rs.getInt("id") + "  | " + rs.getString("nombre") + "\t| " + rs.getString("telefono"));
            }
            con.close();
        } catch (Exception e) { System.out.println("Error: " + e.getMessage()); }
    }

    // --- 2. REGISTRAR CLIENTE ---
    public static void registrarCliente(Scanner scanner) {
        System.out.print("Nombre: "); String nombre = scanner.nextLine();
        System.out.print("Teléfono: "); String telefono = scanner.nextLine();
        
        Connection con = Conexion.conectar();
        if (con == null) return;
        try {
            PreparedStatement pstmt = con.prepareStatement("INSERT INTO clientes (nombre, telefono) VALUES (?, ?)");
            pstmt.setString(1, nombre);
            pstmt.setString(2, telefono);
            pstmt.executeUpdate();
            System.out.println("✅ Cliente guardado.");
            con.close();
        } catch (Exception e) { System.out.println("Error: " + e.getMessage()); }
    }

    // --- 3. REGISTRAR PRÉSTAMO ---
    public static void registrarPrestamo(Scanner scanner) {
        verClientes(); // Muestra lista para elegir
        System.out.print("\nID del Cliente: "); int id = scanner.nextInt();
        System.out.print("Monto: $"); double monto = scanner.nextDouble();
        scanner.nextLine();

        Connection con = Conexion.conectar();
        if (con == null) return;
        try {
            PreparedStatement pstmt = con.prepareStatement("INSERT INTO prestamos (cliente_id, monto, fecha_inicio, estado) VALUES (?, ?, NOW(), 'Activo')");
            pstmt.setInt(1, id);
            pstmt.setDouble(2, monto);
            int filas = pstmt.executeUpdate();
            if (filas > 0) System.out.println("✅ ¡Dinero prestado!");
            else System.out.println("⚠️ Error: Cliente no existe.");
            con.close();
        } catch (Exception e) { System.out.println("Error: " + e.getMessage()); }
    }

    // --- 4. REPORTE DE PRÉSTAMOS (JOIN - ¡LA JOYA DE LA CORONA!) ---
    public static void verReportePrestamos() {
        Connection con = Conexion.conectar();
        if (con == null) return;

        try {
            Statement stmt = con.createStatement();
            // AQUÍ OCURRE LA MAGIA: UNIMOS LAS TABLAS
            String sql = "SELECT prestamos.id, clientes.nombre, prestamos.monto, prestamos.fecha_inicio " +
                         "FROM prestamos " +
                         "JOIN clientes ON prestamos.cliente_id = clientes.id";

            ResultSet rs = stmt.executeQuery(sql);

            System.out.println("\n--- 📊 REPORTE DE DEUDAS ---");
            System.out.println("ID | Cliente\t\t| Debe ($)\t| Fecha");
            System.out.println("----------------------------------------------------");

            while (rs.next()) {
                System.out.println(
                    rs.getInt("id") + "  | " + 
                    rs.getString("nombre") + "\t| $" + 
                    rs.getDouble("monto") + "\t| " + 
                    rs.getDate("fecha_inicio")
                );
            }
            con.close();
        } catch (Exception e) {
            System.out.println("Error en reporte: " + e.getMessage());
        }
    }
}