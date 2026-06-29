let cardActiva = null;

// ==========================================
// CONTROLADOR DEL MODO DÍA / NOCHE
// ==========================================
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggle.addEventListener('click', () => {
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', nextTheme);

    document.getElementById('theme-icon').innerText = isDark ? '🌙' : '☀️';
    document.getElementById('theme-text').innerText = isDark ? 'Modo Oscuro' : 'Modo Claro';
});

// ==========================================
// MANEJO DE SELECCIÓN DE TARJETAS
// ==========================================
function toggleCard(id) {
    const card = document.getElementById('card-' + id);
    if (!card) return;

    if (cardActiva === id) {
        card.classList.remove('activa');
        cardActiva = null;
        return;
    }

    if (cardActiva) {
        const activeCard = document.getElementById('card-' + cardActiva);
        if (activeCard) activeCard.classList.remove('activa');
    }

    card.classList.add('activa');
    cardActiva = id;
}

// ==========================================
// MUTACIÓN DEL DOM: TITULAR H1
// ==========================================
function crearH1() {
    const zona = document.getElementById('zona-interactiva');
    const placeholder = document.getElementById('placeholder');

    if (!document.getElementById('titulo-dinamico')) {
        const h1 = document.createElement('h1');
        h1.id = 'titulo-dinamico';
        h1.innerText = 'Hola DOM';
        h1.style.color = 'var(--text-cyan)';
        zona.appendChild(h1);

        if (placeholder) placeholder.style.display = 'none';
    }
}

function cambiarTextoH1() {
    const h1 = document.getElementById('titulo-dinamico');
    if (h1) {
        const texto = h1.innerText;
        h1.innerText = (texto === 'Hola DOM') ? 'Chau DOM' : 'Hola DOM';
    }
}

function cambiarColorH1() {
    const h1 = document.getElementById('titulo-dinamico');
    if (h1) {
        const colores = ['#00ffcc', '#ff007f', '#0ea5e9', '#d946ef', '#f59e0b', '#10b981', '#ef4444'];
        h1.style.color = colores[Math.floor(Math.random() * colores.length)];
    }
}

// ==========================================
// MUTACIÓN DEL DOM: IMÁGENES
// ==========================================
function cargarImagenDesdeCodigo(url, descripcion) {
    const zona = document.getElementById('zona-interactiva');
    const placeholder = document.getElementById('placeholder');

    // Eliminar H1 si existe para dar lugar a la imagen
    let img = document.getElementById('img-dinamica');

    if (!img) {
        img = document.createElement('img');
        img.id = 'img-dinamica';
        zona.appendChild(img);
    }

    img.src = url;
    img.alt = descripcion;

    if (placeholder) placeholder.style.display = 'none';
}

function cambiarTamanoImagen() {
    const img = document.getElementById('img-dinamica');
    if (img) {
        const esGrande = img.classList.contains('img-grande');
        img.classList.toggle('img-grande', !esGrande);
        img.classList.toggle('img-chica', esGrande);
    }
}
