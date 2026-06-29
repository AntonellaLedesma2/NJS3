// ==========================================
// 1. CONTROL DE TEMA (DÍA / NOCHE)
// ==========================================
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const button = document.getElementById('theme-toggle');
    
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (button) button.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        if (button) button.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    }
}

// Aplicar tema guardado automáticamente al cargar cualquier página
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const button = document.getElementById('theme-toggle');
    if (button) {
        button.textContent = savedTheme === 'light' ? '☀️' : '🌙';
    }

    // Si estamos en la página de tiempo, arrancar el reloj automáticamente
    if (document.getElementById('hora')) {
        mostrarHora();
        setInterval(mostrarHora, 1000);
    }
});

// ==========================================
// 2. LÓGICA DE LOS COMPONENTES
// ==========================================

// ⏰ RELOJ (tiempo.html)
function mostrarHora() {
    const ahora = new Date();
    const h = String(ahora.getHours()).padStart(2, '0');
    const m = String(ahora.getMinutes()).padStart(2, '0');
    const s = String(ahora.getSeconds()).padStart(2, '0');
    const el = document.getElementById('hora');
    if (el) el.textContent = `${h}:${m}:${s}`;
}

// ➕ CALCULADORA (suma.html)
function sumar() {
    const n1 = parseFloat(document.getElementById('n1').value);
    const n2 = parseFloat(document.getElementById('n2').value);
    const el = document.getElementById('resultado');
    if (!el) return;

    if (isNaN(n1) || isNaN(n2)) {
        el.textContent = '⚠️ Ingresá dos números';
        return;
    }
    el.textContent = n1 + n2;
}

// 👋 BIENVENIDA (saludo.html)
function saludar() {
    const nombre = document.getElementById('nombre')?.value.trim();
    const el = document.getElementById('saludo');
    if (!el) return;

    if (!nombre) {
        el.textContent = '¡Escribí tu nombre!';
        return;
    }

    const hora = new Date().getHours();
    let momento = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
    el.textContent = `${momento}, ${nombre}! 👋`;
}

// 🎨 CAMBIO DE COLOR (color.html)
function cambiarColor() {
    const colores = ['#7c3aed', '#06b6d4', '#f472b6', '#34d399', '#fb923c', '#facc15', '#f87171'];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    
    const contenedor = document.querySelector('.container');
    if (contenedor) {
        contenedor.style.borderColor = colorAleatorio;
        contenedor.style.boxShadow = `0 15px 35px ${colorAleatorio}`;
    }
    
    const el = document.getElementById('color-resultado');
    if (el) {
        el.textContent = colorAleatorio;
        el.style.color = colorAleatorio;
    }
}

// 🔢 CONTADOR (contador.html)
let cuenta = 0;
function contar() {
    cuenta++;
    const el = document.getElementById('contador');
    if (el) el.textContent = cuenta;
}

// 👨‍👧‍👦 CONTAR HIJOS (hijos.html)
function contarHijos() {
    const lista = document.getElementById('lista');
    const el = document.getElementById('resultadoHijos');
    if (lista && el) {
        el.textContent = lista.children.length;
    }
}