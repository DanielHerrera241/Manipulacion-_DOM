// --- SELECTORES ---
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// Inicializar ID
idInterno.textContent = nota.dataset.id;

// --- PARTE A: CONTROLES ---

btnCambiarTitulo.addEventListener("click", () => {
    titulo.innerHTML = "Panel de <span>Actualizado</span>";
});

btnToggleDestacado.addEventListener("click", () => {
    nota.classList.toggle("destacada");
});

btnCambiarImagen.addEventListener("click", () => {
    const nuevaImg = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=640&q=80";
    
    // Efecto de parpadeo al cambiar
    imgNota.style.opacity = "0.5";
    setTimeout(() => {
        imgNota.setAttribute("src", nuevaImg);
        imgNota.style.opacity = "1";
        texto.textContent = "¡Imagen y contenido actualizados con éxito!";
    }, 200);
});

// --- PARTE B y C: ADMIN ---

function guardarDatos() {
    const noticias = [];
    document.querySelectorAll(".item").forEach(li => {
        noticias.push({
            titulo: li.querySelector(".item__title").textContent,
            tag: li.querySelector(".pill").textContent,
            fecha: li.querySelector(".fecha-txt").textContent,
            destacada: li.classList.contains("destacada")
        });
    });
    localStorage.setItem("noticias_db_v2", JSON.stringify(noticias));
}

function crearItem(tituloVal, tagVal, fechaVal = null, esDestacada = false) {
    const li = document.createElement("li");
    li.className = esDestacada ? "item destacada" : "item";
    
    li.innerHTML = `
        <div>
            <span class="pill">${tagVal}</span>
            <strong class="item__title">${tituloVal}</strong>
            <div class="muted fecha-txt" style="font-size: 0.75rem; color: #94a3b8; margin-top:4px;">
                ${fechaVal || 'Hoy, ' + new Date().toLocaleTimeString()}
            </div>
        </div>
        <div class="actions">
            <button data-action="toggle" title="Destacar">⭐</button>
            <button data-action="delete" title="Eliminar">🗑️</button>
        </div>
    `;
    return li;
}

formAdd.addEventListener("submit", (e) => {
    e.preventDefault();
    const item = crearItem(inpTitulo.value, inpTag.value);
    lista.prepend(item);
    guardarDatos();
    formAdd.reset();
});

lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const li = btn.closest(".item");
    if (btn.dataset.action === "delete") {
        li.style.opacity = "0";
        setTimeout(() => { li.remove(); guardarDatos(); }, 300);
    } else {
        li.classList.toggle("destacada");
        guardarDatos();
    }
});

window.addEventListener("DOMContentLoaded", () => {
    const guardados = JSON.parse(localStorage.getItem("noticias_db_v2")) || [];
    guardados.forEach(n => lista.appendChild(crearItem(n.titulo, n.tag, n.fecha, n.destacada)));
});