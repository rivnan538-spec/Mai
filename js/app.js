/* Mai — lógica de la página. Los datos viven en js/catalogo.js */
(function () {
  "use strict";

  var estado = { oficio: null, servicio: null, fotoSeleccionada: false };

  function $(id) { return document.getElementById(id); }

  function normalizar(texto) {
    return (texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function enlaceWhatsApp(mensaje) {
    return "https://wa.me/" + WHATSAPP_MAI + "?text=" + encodeURIComponent(mensaje);
  }

  function mostrarPantalla(nombre) {
    ["inicio", "oficio", "cotizacion"].forEach(function (p) {
      $("pantalla-" + p).classList.toggle("activa", p === nombre);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Inicio: rejilla de oficios + buscador ---------- */

  function precioDesde(oficio) {
    return oficio.servicios.length ? oficio.servicios[0].precio : "";
  }

  function pintarOficios(filtro) {
    var contenedor = $("lista-oficios");
    contenedor.innerHTML = "";
    var q = normalizar(filtro).trim();
    var visibles = 0;

    OFICIOS.forEach(function (oficio) {
      var textoBuscable = normalizar(
        oficio.nombre + " " + oficio.sinonimos + " " +
        oficio.servicios.map(function (s) { return s.nombre; }).join(" ")
      );
      var coincide = !q || q.split(/\s+/).every(function (palabra) {
        return textoBuscable.indexOf(palabra) !== -1;
      });
      if (!coincide) return;
      visibles++;

      var boton = document.createElement("button");
      boton.type = "button";
      boton.className = "tarjeta-oficio";
      boton.innerHTML =
        '<span class="inicial">' + oficio.nombre.charAt(0) + "</span>" +
        '<span class="nombre"></span>' +
        '<span class="desde"></span>';
      boton.querySelector(".nombre").textContent = oficio.nombre;
      boton.querySelector(".desde").textContent = precioDesde(oficio);
      boton.addEventListener("click", function () { abrirOficio(oficio); });
      contenedor.appendChild(boton);
    });

    $("sin-resultados").classList.toggle("oculto", visibles > 0);
  }

  /* ---------- Oficio: técnico (si hay) + servicios ---------- */

  function pintarTecnico(oficio) {
    var contenedor = $("oficio-tecnico");
    contenedor.innerHTML = "";
    var tecnico = null;
    TECNICOS.forEach(function (t) { if (t.oficio === oficio.id) tecnico = t; });
    if (!tecnico) return;

    var ficha = document.createElement("div");
    ficha.className = "ficha-tecnico";
    var fotoHtml = tecnico.foto
      ? '<img class="foto" src="' + tecnico.foto + '" alt="Foto de ' + tecnico.nombre + '">'
      : '<div class="foto-vacia" aria-hidden="true">' + tecnico.nombre.charAt(0) + "</div>";
    ficha.innerHTML = fotoHtml +
      "<div>" +
      '<p class="nombre"></p>' +
      '<p class="detalle"></p>' +
      "</div>";
    ficha.querySelector(".nombre").textContent = tecnico.nombre + " · " + oficio.nombre;
    ficha.querySelector(".detalle").textContent =
      (tecnico.descripcion || "") + (tecnico.zona ? " Zona: " + tecnico.zona + "." : "");
    contenedor.appendChild(ficha);
  }

  function abrirOficio(oficio) {
    estado.oficio = oficio;
    estado.servicio = null;
    $("oficio-titulo").textContent = oficio.nombre;
    pintarTecnico(oficio);

    var lista = $("lista-servicios");
    lista.innerHTML = "";
    oficio.servicios.forEach(function (servicio) {
      var boton = document.createElement("button");
      boton.type = "button";
      boton.className = "tarjeta-servicio";
      boton.innerHTML =
        '<span class="nombre"></span>' +
        '<span class="precio"></span>' +
        '<span class="nota"></span>';
      boton.querySelector(".nombre").textContent = servicio.nombre;
      boton.querySelector(".precio").textContent = servicio.precio;
      boton.querySelector(".nota").textContent = servicio.nota || "";
      boton.addEventListener("click", function () { abrirCotizacion(oficio, servicio); });
      lista.appendChild(boton);
    });

    mostrarPantalla("oficio");
  }

  /* ---------- Cotización ---------- */

  function abrirCotizacion(oficio, servicio) {
    estado.oficio = oficio;
    estado.servicio = servicio;
    var caja = $("servicio-elegido");
    caja.innerHTML = "";
    var linea1 = document.createElement("span");
    linea1.textContent = oficio.nombre + " — " + servicio.nombre;
    var linea2 = document.createElement("span");
    linea2.className = "precio";
    linea2.textContent = servicio.precio + " (aproximado)";
    caja.appendChild(linea1);
    caja.appendChild(linea2);
    mostrarPantalla("cotizacion");
  }

  function construirMensaje() {
    var nombre = $("campo-nombre").value.trim();
    var telefono = $("campo-telefono").value.trim();
    var descripcion = $("campo-descripcion").value.trim();
    var medidas = $("campo-medidas").value.trim();
    var direccion = $("campo-direccion").value.trim();
    var cp = $("campo-cp").value.trim();
    var urgencia = $("campo-urgencia").value;
    var fecha = $("campo-fecha").value;

    var lineas = [
      "Hola Mai, quiero cotizar un servicio.",
      "",
      "Oficio: " + estado.oficio.nombre,
      "Trabajo: " + estado.servicio.nombre,
      "Precio de referencia: " + estado.servicio.precio + " (aproximado)"
    ];
    if (nombre) lineas.push("Nombre: " + nombre);
    if (telefono) lineas.push("Teléfono: " + telefono);
    if (descripcion) lineas.push("Descripción: " + descripcion);
    if (medidas) lineas.push("Medidas / cantidad: " + medidas);
    if (direccion) lineas.push("Dirección completa: " + direccion);
    if (cp) lineas.push("Código postal: " + cp);
    lineas.push("Urgencia: " + urgencia);
    if (fecha) lineas.push("Fecha deseada: " + fecha);
    lineas.push("");
    lineas.push(estado.fotoSeleccionada
      ? "Te adjunto aquí la foto del problema."
      : "Si necesitas foto del problema, te la mando por aquí.");
    return lineas.join("\n");
  }

  /* ---------- Arranque ---------- */

  function iniciar() {
    var enlaceAsesor = enlaceWhatsApp("Hola Mai, quiero hablar con un asesor.");
    $("btn-asesor").href = enlaceAsesor;
    $("btn-asesor-top").href = enlaceAsesor;

    pintarOficios("");
    $("buscador").addEventListener("input", function (e) { pintarOficios(e.target.value); });

    $("btn-no-veo").addEventListener("click", function () {
      abrirCotizacion(
        { nombre: "Otro servicio", sinonimos: "", servicios: [] },
        { nombre: "Cotización personalizada", precio: "cotización según el trabajo", nota: "" }
      );
    });

    $("btn-problema").addEventListener("click", function () {
      abrirCotizacion(
        { nombre: "Otro servicio", sinonimos: "", servicios: [] },
        { nombre: "Problema específico / cotización personalizada", precio: "cotización según el trabajo", nota: "" }
      );
    });

    $("btn-otro-trabajo").addEventListener("click", function () {
      if (!estado.oficio) return;
      abrirCotizacion(estado.oficio, {
        nombre: "Otro trabajo de " + estado.oficio.nombre.toLowerCase(),
        precio: "cotización según el trabajo",
        nota: ""
      });
    });

    document.querySelectorAll("[data-volver]").forEach(function (boton) {
      boton.addEventListener("click", function () {
        var destino = boton.getAttribute("data-volver");
        if (destino === "oficio" && (!estado.oficio || OFICIOS.indexOf(estado.oficio) === -1)) {
          destino = "inicio";
        }
        mostrarPantalla(destino);
      });
    });

    $("campo-foto").addEventListener("change", function (e) {
      var archivo = e.target.files && e.target.files[0];
      estado.fotoSeleccionada = !!archivo;
      var previa = $("foto-previa");
      if (archivo) {
        previa.src = URL.createObjectURL(archivo);
        previa.classList.remove("oculto");
      } else {
        previa.classList.add("oculto");
        previa.removeAttribute("src");
      }
    });

    $("form-cotizacion").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!estado.oficio || !estado.servicio) return;
      window.open(enlaceWhatsApp(construirMensaje()), "_blank");
    });
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", iniciar);
  }

  // Exportado solo para pruebas locales con Node.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { enlaceWhatsApp: enlaceWhatsApp, normalizar: normalizar };
  }
})();
