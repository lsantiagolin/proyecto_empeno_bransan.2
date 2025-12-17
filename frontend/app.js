document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. LÓGICA DE LOGIN (INICIAR SESIÓN)
    // ==========================================
    const authForm = document.getElementById('auth-form');
    
    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const username = usernameInput.value;
            const password = passwordInput.value;

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();

                if (data.success) {
                    alert('¡Bienvenido ' + data.user.nombre + '!');
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('currentUser', data.user.nombre);
                    window.location.href = 'index.html';
                } else {
                    alert('❌ Error: ' + data.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('⚠️ Error de conexión con el servidor');
            }
        });

        // Botón Invitado
        const guestBtn = document.getElementById('guest-btn');
        if(guestBtn) {
            guestBtn.addEventListener('click', () => {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('currentUser', 'Invitado');
                window.location.href = 'index.html';
            });
        }
    }

    // ==========================================
    // 2. LÓGICA DE REGISTRO DE EMPEÑO
    // ==========================================
    const registroForm = document.getElementById('registro-form');

    if (registroForm) {
        registroForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const datos = {
                articulo: document.getElementById('articulo').value,
                monto: document.getElementById('monto').value,
                descripcion: document.getElementById('descripcion').value,
                cliente: document.getElementById('cliente').value
            };

            try {
                const response = await fetch('http://localhost:3000/registro', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(datos)
                });

                const data = await response.json();

                if (data.success) {
                    alert('✅ ' + data.message);
                    window.location.href = 'inventario.html'; 
                } else {
                    alert('❌ Error al guardar: ' + data.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('⚠️ Error de conexión al intentar guardar.');
            }
        });
    }

    // ==========================================
    // 3. LÓGICA GENERAL (SIDEBAR, USER, LOGOUT)
    // ==========================================

    // Mostrar nombre del usuario
    const userNameDisplay = document.querySelector('.user-name-display');
    if (userNameDisplay) {
        userNameDisplay.textContent = localStorage.getItem('currentUser') || 'Admin';
    }

    // Menú Lateral
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggle-sidebar-btn');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            sidebar.classList.toggle('w-72');
        });
    }

    // Botón Salir (Logout)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('currentUser');
            window.location.href = 'login.html';
        });
    } // <--- AQUÍ CERRAMOS EL BLOQUE DE LOGOUT ANTES DE EMPEZAR EL INVENTARIO

    // ==========================================
    // 4. LÓGICA DE CARGAR INVENTARIO
    // ==========================================
    
    // Esta parte queda independiente y limpia
    const tablaInventario = document.getElementById('lista-inventario');

    if (tablaInventario) {
        cargarInventario();
    }

    async function cargarInventario() {
        try {
            const response = await fetch('http://localhost:3000/inventario');
            const productos = await response.json();

            tablaInventario.innerHTML = '';

            productos.forEach(item => {
                const fila = document.createElement('tr');
                fila.className = "hover:bg-indigo-50/20 transition";
                
                fila.innerHTML = `
                    <td class="px-6 py-4 text-gray-500 font-mono">#${item.id}</td>
                    <td class="px-6 py-4 font-bold text-gray-800">${item.articulo}</td>
                    <td class="px-6 py-4 text-gray-600">${item.cliente}</td>
                    <td class="px-6 py-4 text-emerald-600 font-bold">$${item.monto}</td>
                    <td class="px-6 py-4">
                        <span class="px-2 py-1 rounded-full text-xs font-bold ${item.estado === 'ACTIVO' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}">
                            ${item.estado}
                        </span>
                    </td>
                `;
                tablaInventario.appendChild(fila);
            });

        } catch (error) {
            console.error('Error cargando inventario:', error);
            tablaInventario.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-red-500">Error cargando datos</td></tr>';
        }
    }

}); // <--- FIN DE TODO