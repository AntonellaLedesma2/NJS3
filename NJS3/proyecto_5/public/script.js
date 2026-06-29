let nodoCount = 0;
let totalAttributesCount = 0;

const display = document.getElementById('display');
const countLabel = document.getElementById('count-nodos');
const attributesLabel = document.getElementById('count-attributes');
const logContent = document.getElementById('logContent');

// Función nativa para inyectar nodos de forma segura y controlada
function addHTML(tipo) {
    const timeStamp = new Date().toLocaleTimeString();
    
    if (tipo === 'text') {
        const h3 = document.createElement('h3');
        h3.className = 'node-text';
        h3.innerText = `Nodo_${nodoCount + 1}`;
        display.appendChild(h3);
        
        totalAttributesCount += 1; // class
        addLog(`[${timeStamp}] Se añadió Nodo Texto (#${nodoCount + 1})`);
    } else {
        const img = document.createElement('img');
        img.className = 'node-img';
        img.src = `https://picsum.photos/80?random=${nodoCount}`;
        img.alt = `Random Node ${nodoCount}`;
        display.appendChild(img);
        
        totalAttributesCount += 3; // class, src, alt
        addLog(`[${timeStamp}] Se añadió Nodo Imagen (ID: random=${nodoCount})`);
    }

    nodoCount++;
    countLabel.innerText = nodoCount;
    attributesLabel.innerText = totalAttributesCount;
    
    display.scrollTop = display.scrollHeight;
    logContent.scrollTop = logContent.scrollHeight;
}

function addLog(text) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerText = text;
    logContent.appendChild(entry);
}

// Cambiar de Día a Noche usando atributos HTML elementales
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const themeBtn = document.getElementById('themeBtn');
    
    if (currentTheme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        themeBtn.innerText = "Modo Día ☀️";
        addLog(`[${new Date().toLocaleTimeString()}] Tema cambiado a Modo Noche.`);
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeBtn.innerText = "Modo Noche 🌙";
        addLog(`[${new Date().toLocaleTimeString()}] Tema cambiado a Modo Día.`);
    }
    logContent.scrollTop = logContent.scrollHeight;
}

// Intervalo para el funcionamiento del reloj del footer
setInterval(() => {
    const timeDisplay = document.getElementById('current-time');
    const now = new Date();
    timeDisplay.innerText = now.toLocaleTimeString();
}, 1000);