// JavaScript de la página.
// Solo se utiliza para copiar los datos bancarios y cerrar el menú móvil.

// Copiar cuenta o CLABE al portapapeles.
const botonesCopiar = document.querySelectorAll(".copy-button");
const mensajeCopia = document.getElementById("mensajeCopia");

botonesCopiar.forEach(function(boton) {
  boton.addEventListener("click", function() {
    const dato = boton.getAttribute("data-copy");

    navigator.clipboard.writeText(dato).then(function() {
      mensajeCopia.textContent = "Dato copiado correctamente.";
    }).catch(function() {
      mensajeCopia.textContent = "No se pudo copiar. Puedes seleccionar el número manualmente.";
    });
  });
});

// Cerrar el menú de navegación después de seleccionar una sección en celular.
const enlacesMenu = document.querySelectorAll("#menuPrincipal .nav-link");
const menu = document.getElementById("menuPrincipal");

enlacesMenu.forEach(function(enlace) {
  enlace.addEventListener("click", function() {
    if (menu.classList.contains("show")) {
      const menuBootstrap = bootstrap.Collapse.getOrCreateInstance(menu);
      menuBootstrap.hide();
    }
  });
});
