// JavaScript de la página (sin librerías).
// 1) Menú móvil  2) Copiar datos bancarios  3) Visor de fotos de la galería

// ---------- 1) Menú móvil ----------
const botonMenu = document.querySelector(".nav-toggle");
const menu = document.getElementById("menuPrincipal");

botonMenu.addEventListener("click", function () {
  const abierto = menu.classList.toggle("open");
  botonMenu.setAttribute("aria-expanded", abierto);
});

// Cierra el menú al elegir una sección.
menu.querySelectorAll("a").forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    menu.classList.remove("open");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});

// ---------- 2) Copiar cuenta o CLABE ----------
const mensajeCopia = document.getElementById("mensajeCopia");

document.querySelectorAll(".copy-button").forEach(function (boton) {
  boton.addEventListener("click", function () {
    const dato = boton.getAttribute("data-copy");

    navigator.clipboard.writeText(dato).then(function () {
      mensajeCopia.textContent = "Dato copiado correctamente.";
    }).catch(function () {
      mensajeCopia.textContent = "No se pudo copiar. Puedes seleccionar el número manualmente.";
    });
  });
});

// ---------- 3) Visor de fotos ----------
// Toma automáticamente todas las fotos de .gallery-grid:
// al agregar un <li> nuevo en el HTML, el visor lo incluye solo.
const visor = document.getElementById("visor");
const visorImg = document.getElementById("visorImg");
const visorPie = document.getElementById("visorPie");
const fotos = Array.from(document.querySelectorAll(".gallery-grid img"));
let actual = 0;

function mostrar(indice) {
  actual = (indice + fotos.length) % fotos.length;
  visorImg.src = fotos[actual].src;
  visorImg.alt = fotos[actual].alt;
  visorPie.textContent = fotos[actual].alt;
}

function abrir(indice) {
  mostrar(indice);
  visor.showModal();
}

fotos.forEach(function (foto, i) {
  foto.closest("button").addEventListener("click", function () { abrir(i); });
});

document.querySelector("[data-gallery-open]").addEventListener("click", function () { abrir(0); });
document.getElementById("visorPrev").addEventListener("click", function () { mostrar(actual - 1); });
document.getElementById("visorNext").addEventListener("click", function () { mostrar(actual + 1); });

visor.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") mostrar(actual - 1);
  if (e.key === "ArrowRight") mostrar(actual + 1);
});

// Clic fuera de la foto cierra el visor.
visor.addEventListener("click", function (e) {
  if (e.target === visor) visor.close();
});