"use strict";

var formulario;
var inputContactoNombre;
var inputContactoEmail;
var inputContactoMensaje;
var mensajeErrorContacto;

window.addEventListener("DOMContentLoaded", function () {
    formulario = document.getElementById("formulario-contacto");
    inputContactoNombre = document.getElementById("contacto-nombre");
    inputContactoEmail = document.getElementById("contacto-email");
    inputContactoMensaje = document.getElementById("contacto-mensaje");
    mensajeErrorContacto = document.getElementById("mensaje-error-contacto");

    formulario.addEventListener("submit", validarFormulario);
});

function validarFormulario(evento) {
    var nombre;
    var email;
    var mensaje;
    var errores;
    var regexAlfanumerico;
    var regexEmail;
    var destinatario;
    var asunto;
    var cuerpo;
    var urlMailto;

    evento.preventDefault();

    nombre = inputContactoNombre.value.trim();
    email = inputContactoEmail.value.trim();
    mensaje = inputContactoMensaje.value.trim();
    errores = [];
    regexAlfanumerico = /^[a-zA-Z0-9]+$/;
    regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (nombre === "" || regexAlfanumerico.test(nombre) === false) {
        errores.push("El nombre debe ser alfanumérico (sin espacios ni símbolos).");
    }

    if (email === "" || regexEmail.test(email) === false) {
        errores.push("Debe ingresar un correo electrónico válido (ej: usuario@mail.com).");
    }

    if (mensaje.length <= 5) {
        errores.push("El mensaje debe tener estrictamente más de 5 caracteres.");
    }

    if (errores.length > 0) {
        mensajeErrorContacto.textContent = errores.join(" | ");
        mensajeErrorContacto.classList.remove("oculto");
    } else {
        mensajeErrorContacto.classList.add("oculto");

        destinatario = "profesor@uai.edu.ar";
        asunto = "Reporte de Defensa de la Torre - " + nombre;
        cuerpo = "Comandante: " + nombre + "\nCorreo: " + email + "\n\nReporte:\n" + mensaje;
        urlMailto = "mailto:" + destinatario + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);

        window.location.href = urlMailto;
        formulario.reset();
    }
}