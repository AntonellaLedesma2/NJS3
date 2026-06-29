// Base de datos simulada en memoria del cliente para evitar duplicados
const usuariosRegistrados = new Set();

// Elementos del DOM
const registroForm = document.getElementById('registroForm');
const formAlert = document.getElementById('form-alert');
const resContainer = document.getElementById('resultado-container');
const displayInner = document.getElementById('display-inner');
const themeToggle = document.getElementById('theme-toggle');

// Elementos de los paneles funcionales laterales
const statCount = document.getElementById('stat-count');
const statTime = document.getElementById('stat-time');
const logList = document.getElementById('log-list');

// --- LÓGICA DE REGISTRO Y VALIDACIÓN ---
registroForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Captura de valores
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim().toLowerCase();
    const edad = document.getElementById('edad').value;
    const pais = document.getElementById('pais').value;
    const genero = document.querySelector('input[name="genero"]:checked')?.value || 'No especificado';
    const newsletter = document.getElementById('newsletter').checked ? 'Suscrito' : 'No suscrito';

    // FUNCIÓN INNOVADORA: Validar si el email ya existe
    if (usuariosRegistrados.has(correo)) {
        formAlert.textContent = `❌ Error: El correo [${correo}] ya se encuentra registrado en el sistema.`;
        formAlert.className = "alert-banner alert-error";
        formAlert.style.display = 'block';
        resContainer.style.display = 'none'; // Esconde resultado anterior si falla
        return;
    }

    // Si pasa la validación, agregar al registro
    usuariosRegistrados.add(correo);

    // Feedback visual positivo
    formAlert.textContent = "✔ ¡Usuario registrado de forma válida!";
    formAlert.className = "alert-banner alert-success";
    formAlert.style.display = 'block';

    // Construcción del HTML dinámico (Output en el mismo HTML)
    displayInner.innerHTML = `
        <div class="output-grid">
            <p><span>> NOMBRE:</span> ${nombre}</p>
            <p><span>> EMAIL:</span> ${correo}</p>
            <p><span>> EDAD:</span> ${edad} años</p>
            <p><span>> PAÍS:</span> ${pais}</p>
            <p><span>> GÉNERO:</span> ${genero}</p>
            <p><span>> STATUS:</span> ${newsletter}</p>
        </div>
    `;
    resContainer.style.display = 'block';

    // Actualizar Paneles Laterales (Espacios funcionales)
    actualizarDashboard(nombre, correo);
    
    // Limpiar formulario tras el éxito
    registroForm.reset();
});

// Función para rellenar los componentes del dashboard lateral
function actualizarDashboard(nombre, correo) {
    // 1. Contador
    statCount.textContent = usuariosRegistrados.size;
    
    // 2. Timestamp
    const ahora = new Date();
    statTime.textContent = ahora.toTimeString().split(' ')[0];

    // 3. Agregar al historial lateral (Log)
    if (usuariosRegistrados.size === 1) {
        logList.innerHTML = ''; // Limpiar el "Esperando ingresos..."
    }
    const li = document.createElement('li');
    li.innerHTML = `<span class="log-arrow">></span> <strong>${nombre}</strong> (${correo})`;
    logList.prepend(li); // Agrega el más reciente arriba
}

// --- LÓGICA MODO DÍA / NOCHE (THEME TOGGLE) ---
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.textContent = '☀️ Modo Día';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '🌙 Modo Noche';
    }
});