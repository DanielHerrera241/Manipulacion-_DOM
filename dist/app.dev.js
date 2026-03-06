"use strict";

// ==========================================
// PARTE A: Leer y actualizar contenido
// ==========================================
var titulo = document.querySelector("#titulo");
var nota = document.querySelector("#nota");
var texto = document.querySelector(".nota__texto");
var idInterno = document.querySelector("#idInterno");
var imgNota = document.querySelector("#imgNota");
var btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
var btnToggleDestacado = document.querySelector("#btnToggleDestacado");
var btnCambiarImagen = document.querySelector("#btnCambiarImagen"); // Leer data-id del HTML

idInterno.textContent = nota.dataset.id; // 1. Actualizar texto del título

btnCambiarTitulo.addEventListener("click", function () {
  titulo.textContent = "Panel de Noticias (Actualizado)";
}); // 2. Alternar clase CSS destacada

btnToggleDestacado.addEventListener("click", function () {
  nota.classList.toggle("destacada");
}); // 3. Cambiar imagen y texto descriptivo

btnCambiarImagen.addEventListener("click", function () {
  var nuevaImg = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=640&q=80";
  imgNota.setAttribute("src", nuevaImg);
  texto.textContent = "La imagen y el texto fueron actualizados desde el DOM exitosamente.";
}); // ==========================================
// PARTE B e Y C: Admin de noticias y LocalStorage
// ==========================================

var formAdd = document.querySelector("#formAdd");
var inpTitulo = document.querySelector("#inpTitulo");
var inpTag = document.querySelector("#inpTag");
var lista = document.querySelector("#lista"); // Función para guardar en LocalStorage (Parte C)

function guardarDatos() {
  var noticias = [];
  document.querySelectorAll(".item").forEach(function (li) {
    noticias.push({
      titulo: li.querySelector(".item__title").textContent,
      tag: li.querySelector(".pill").textContent,
      fecha: li.querySelector(".fecha-txt").textContent,
      destacada: li.classList.contains("destacada")
    });
  });
  localStorage.setItem("noticias_storage", JSON.stringify(noticias));
} // Función para crear nodos del DOM de forma segura


function crearItem(tituloVal, tagVal) {
  var fechaVal = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
  var esDestacada = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
  var li = document.createElement("li");
  li.className = esDestacada ? "item destacada" : "item";
  li.innerHTML = "\n        <div>\n            <strong class=\"item__title\"></strong><br>\n            <div style=\"margin-top:5px;\">\n                <span class=\"pill\"></span>\n                <span class=\"muted fecha-txt\"></span>\n            </div>\n        </div>\n        <div class=\"actions\">\n            <button data-action=\"toggle\">\u2B50</button>\n            <button data-action=\"delete\" class=\"btn-delete\">Eliminar</button>\n        </div>\n    "; // Asignar valores con textContent por seguridad

  li.querySelector(".item__title").textContent = tituloVal;
  li.querySelector(".pill").textContent = tagVal;
  li.querySelector(".fecha-txt").textContent = fechaVal || "Creado: ".concat(new Date().toLocaleTimeString());
  return li;
} // Evento Agregar Noticia


formAdd.addEventListener("submit", function (e) {
  e.preventDefault();
  var nuevoItem = crearItem(inpTitulo.value, inpTag.value);
  lista.prepend(nuevoItem);
  guardarDatos();
  formAdd.reset();
  inpTitulo.focus();
}); // Delegación de eventos para optimizar rendimiento

lista.addEventListener("click", function (e) {
  var btn = e.target.closest("button");
  if (!btn) return;
  var li = btn.closest(".item");
  var accion = btn.dataset.action;

  if (accion === "delete") {
    li.remove();
  } else if (accion === "toggle") {
    li.classList.toggle("destacada");
  }

  guardarDatos();
}); // Cargar datos al iniciar la página (Persistencia)

window.addEventListener("DOMContentLoaded", function () {
  var guardados = JSON.parse(localStorage.getItem("noticias_storage")) || [];
  guardados.forEach(function (n) {
    var item = crearItem(n.titulo, n.tag, n.fecha, n.destacada);
    lista.appendChild(item);
  });
});
//# sourceMappingURL=app.dev.js.map
