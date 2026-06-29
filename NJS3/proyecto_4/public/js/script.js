const LINKS_DATA = [
    { href: "https://www.google.com",    text: "Google — Buscador",        newHref: "https://www.youtube.com",  newText: "YouTube — Videos"      },
    { href: "https://www.wikipedia.org", text: "Wikipedia — Enciclopedia",  newHref: "https://www.github.com",   newText: "GitHub — Repositorios"  },
    { href: "https://www.twitter.com",   text: "Twitter / X — Social",     newHref: "https://www.reddit.com",   newText: "Reddit — Comunidades"   },
    { href: "https://www.amazon.com",    text: "Amazon — Tienda",           newHref: "https://www.netflix.com",  newText: "Netflix — Streaming"    },
    { href: "https://www.spotify.com",   text: "Spotify — Música",          newHref: "https://www.twitch.tv",    newText: "Twitch — Streams live"  },
];

let clickCount = 0;

// --- LÓGICA TEMA DÍA / NOCHE ---
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('light-theme');
    
    const btn = document.getElementById('themeBtn');
    if(body.classList.contains('light-theme')) {
        btn.innerText = "☀️ Modo Día";
        localStorage.setItem('theme', 'light');
    } else {
        btn.innerText = "🌙 Modo Noche";
        localStorage.setItem('theme', 'dark');
    }
}

// Aplicar tema guardado al cargar
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const btn = document.getElementById('themeBtn');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        if(btn) btn.innerText = "☀️ Modo Día";
    }
    
    // Iniciar el sistema de relleno funcional de espacios
    actualizarInfoExtra();
    setInterval(actualizarReloj, 1000);
});

// --- COMPONENTES PARA RELLENO DE ESPACIO VACÍO ---
function actualizarReloj() {
    const el = document.getElementById('liveClock');
    if(el) el.innerText = new Date().toLocaleTimeString();
}

function actualizarInfoExtra() {
    const totalNodos = document.querySelectorAll("#contenedorLinks .enlace-dinamico").length;
    const elClicks = document.getElementById('clickCounter');
    const elNodos = document.getElementById('domNodesCount');
    if(elClicks) elClicks.innerText = clickCount;
    if(elNodos) elNodos.innerText = totalNodos;
}

// --- MANIPULACIÓN DEL DOM ORIGINAL ---
function getTimestamp() {
    return new Date().toTimeString().slice(0, 8);
}

function appendLog(html) {
    const consola = document.getElementById("consola");
    if (!consola) return;
    const emptyState = consola.querySelector(".empty-state");
    if (emptyState) emptyState.remove();

    const entry = document.createElement("div");
    entry.className = "log-entry";
    entry.innerHTML = html;
    consola.appendChild(entry);
    consola.scrollTop = consola.scrollHeight;
}

function crearNodos() {
    clickCount++;
    const contenedor = document.getElementById("contenedorLinks");
    contenedor.innerHTML = "";

    appendLog(`
        <div class="log-timestamp">${getTimestamp()}</div>
        <span class="log-tag info">INIT</span>
        <span class="log-text">Creando 5 nodos &lt;a&gt; en el DOM...</span>
    `);

    LINKS_DATA.forEach((data, i) => {
        const link = document.createElement("a");
        link.href = data.href;
        link.innerText = data.text;
        link.target = "_blank";
        link.className = "enlace-dinamico";
        contenedor.appendChild(link);

        setTimeout(() => {
            appendLog(`
                <div class="log-timestamp">${getTimestamp()}</div>
                <span class="log-tag info">CREATE</span>
                <span class="log-text">Nodo <strong>#${i + 1}</strong> — </span>
                <span class="log-attr">href</span>=<span class="log-new">"${data.href}"</span>
            `);
            actualizarInfoExtra();
        }, i * 90);
    });

    setTimeout(() => {
        appendLog(`
            <hr class="log-divider">
            <div class="log-timestamp">${getTimestamp()}</div>
            <span class="log-tag info">DONE</span>
            <span class="log-dim">5 nodos creados correctamente.</span>
        `);
    }, LINKS_DATA.length * 90 + 50);
}

function modificarNodos() {
    clickCount++;
    const links = document.querySelectorAll("#contenedorLinks .enlace-dinamico");

    if (links.length === 0) {
        appendLog(`
            <div class="log-timestamp">${getTimestamp()}</div>
            <span class="log-tag warn">WARN</span>
            <span class="log-text">No hay nodos. Ejecutá <strong>crearNodos()</strong> primero.</span>
        `);
        actualizarInfoExtra();
        return;
    }

    appendLog(`
        <hr class="log-divider">
        <div class="log-timestamp">${getTimestamp()}</div>
        <span class="log-tag success">MOD</span>
        <span class="log-text">Iniciando modificación de atributos...</span>
    `);

    links.forEach((link, i) => {
        const data = LINKS_DATA[i];
        const prev = { href: link.href, text: link.innerText };

        setTimeout(() => {
            link.href      = data.newHref;
            link.innerText = data.newText;
            link.className = "enlace-dinamico modified";

            appendLog(`
                <div class="log-timestamp">${getTimestamp()}</div>
                <span class="log-tag success">SET</span>
                <span class="log-text">Nodo <strong>#${i + 1}</strong></span><br>
                &nbsp;&nbsp;<span class="log-dim">attr:</span> <span class="log-attr">href</span><br>
                &nbsp;&nbsp;<span class="log-dim">old :</span> <span class="log-old">${prev.href}</span><br>
                &nbsp;&nbsp;<span class="log-dim">new :</span> <span class="log-new">${data.newHref}</span>
            `);
        }, i * 180);
    });

    setTimeout(() => {
        appendLog(`
            <hr class="log-divider">
            <div class="log-timestamp">${getTimestamp()}</div>
            <span class="log-tag success">DONE</span>
            <span class="log-dim">Todos los atributos fueron modificados.</span>
            <span class="cursor-blink"></span>
        `);
        actualizarInfoExtra();
    }, links.length * 180 + 80);
}