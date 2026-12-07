"use strict";
var btnVolverMenuHud;
var contenedorTablero;
var modalTorre;
var modalGameOver;
var modalVictoria;
var modalHistorial;
var mensajeErrorTorre;
var btnComprarBasica;
var btnComprarPesada;
var btnCancelar;
var btnReiniciar;
var btnReiniciarVictoria;
var btnSiguienteNivel;
var btnVolverMenuDerrota;
var btnVolverMenuVictoria;
var btnHistorial;
var btnCerrarHistorial;
var listaHistorial;
var hudOro;
var hudVidas;
var hudPuntos;
var spanPuntajeFinal;
var spanPuntajeVictoria;
var tituloVictoria;
var audioFondo;

var oroJugador = 100;
var vidasJugador = 10;
var puntosJugador = 0;
var celdaSeleccionada = null;
var loopJuego = null;
var enemigos = [];
var torresActivas = [];
var eventosInicializados = false;

var mapaNivel1 = [
    [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    [0, 2, 1, 2, 0, 0, 2, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 2, 0, 1, 2, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

var caminoCoordenadas = [
    [0, 2], [1, 2], [2, 2], [2, 3], [2, 4],
    [2, 5], [2, 6], [3, 6], [4, 6], [4, 7],
    [4, 8], [4, 9]
];

var mapaNivel2 = [
    [0, 2, 0, 0, 0, 0, 0, 2, 0, 0],
    [1, 1, 1, 2, 0, 1, 1, 1, 1, 0],
    [0, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    [0, 2, 1, 0, 2, 1, 0, 2, 1, 0],
    [0, 0, 1, 1, 1, 1, 0, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 1]
];

var caminoCoordenadasNivel2 = [
    [1, 0], [1, 1], [1, 2],
    [2, 2], [3, 2], [4, 2],
    [4, 3], [4, 4], [4, 5],
    [3, 5], [2, 5], [1, 5],
    [1, 6], [1, 7], [1, 8],
    [2, 8], [3, 8], [4, 8], [5, 8], [5, 9]
];

var nivelActual = 1;
var mapaActivo;
var caminoActivo;

window.addEventListener("DOMContentLoaded", function () {
    modalHistorial = document.getElementById("modal-historial");
    btnHistorial = document.getElementById("btn-historial");
    btnCerrarHistorial = document.getElementById("btn-cerrar-historial");
    listaHistorial = document.getElementById("lista-historial");

    if (btnHistorial) {
        btnHistorial.addEventListener("click", abrirHistorial);
    }

    if (btnCerrarHistorial) {
        btnCerrarHistorial.addEventListener("click", function () {
            modalHistorial.classList.add("oculto");
        });
    }

    mostrarRecord();
});

function obtenerHistorial() {
    var datos;
    var historial;

    try {
        datos = localStorage.getItem("historialPartidas");
        historial = datos ? JSON.parse(datos) : [];
        if (Object.prototype.toString.call(historial) !== "[object Array]") {
            return [];
        }
        return historial;
    } catch (error) {
        return [];
    }
}

function abrirHistorial() {
    var historialGuardado;
    var liVacio;
    var i;
    var partida;
    var li;

    listaHistorial.textContent = "";
    historialGuardado = obtenerHistorial();

    if (historialGuardado.length === 0) {
        liVacio = document.createElement("li");
        liVacio.classList.add("item-historial");
        liVacio.textContent = "No hay partidas registradas todavía.";
        listaHistorial.appendChild(liVacio);
    } else {
        for (i = 0; i < historialGuardado.length; i++) {
            partida = historialGuardado[i];
            li = document.createElement("li");
            li.classList.add("item-historial");
            li.textContent = partida.nombre + " - " + partida.puntos + " pts (" + partida.resultado + ")";
            listaHistorial.appendChild(li);
        }
    }

    modalHistorial.classList.remove("oculto");
}

function cargarNivel(numero) {
    nivelActual = numero;
    if (nivelActual === 1) {
        mapaActivo = mapaNivel1;
        caminoActivo = caminoCoordenadas;
    } else if (nivelActual === 2) {
        mapaActivo = mapaNivel2;
        caminoActivo = caminoCoordenadasNivel2;
    }
}

function inicializarJuego() {
    contenedorTablero = document.getElementById("tablero-juego");
    modalTorre = document.getElementById("modal-torre");
    modalGameOver = document.getElementById("modal-game-over");
    modalVictoria = document.getElementById("modal-victoria");
    mensajeErrorTorre = document.getElementById("mensaje-error-torre");

    btnComprarBasica = document.getElementById("btn-comprar-basica");
    btnComprarPesada = document.getElementById("btn-comprar-pesada");
    btnCancelar = document.getElementById("btn-cancelar");
    btnReiniciar = document.getElementById("btn-reiniciar");
    btnReiniciarVictoria = document.getElementById("btn-reiniciar-victoria");
    btnSiguienteNivel = document.getElementById("btn-siguiente-nivel");
    btnVolverMenuDerrota = document.getElementById("btn-volver-menu-derrota");
    btnVolverMenuVictoria = document.getElementById("btn-volver-menu-victoria");
    btnVolverMenuHud = document.getElementById("btn-volver-menu-hud");
    tituloVictoria = document.getElementById("titulo-victoria");

    hudOro = document.getElementById("hud-oro");
    hudVidas = document.getElementById("hud-vidas");
    hudPuntos = document.getElementById("hud-puntos");
    spanPuntajeFinal = document.getElementById("puntaje-final");
    spanPuntajeVictoria = document.getElementById("puntaje-victoria");

    if (modalHistorial) {
        modalHistorial.classList.add("oculto");
    }
    if (mensajeErrorTorre) {
        mensajeErrorTorre.classList.add("oculto");
    }
    modalTorre.classList.add("oculto");
    modalGameOver.classList.add("oculto");
    modalVictoria.classList.add("oculto");

    oroJugador = 100;
    vidasJugador = 10;
    puntosJugador = 0;
    enemigos = [];
    torresActivas = [];
    celdaSeleccionada = null;
    nivelActual = 1;

    hudOro.textContent = oroJugador;
    hudVidas.textContent = vidasJugador;
    hudPuntos.textContent = puntosJugador;

    audioFondo = document.getElementById("audio-fondo");
    if (audioFondo) {
        audioFondo.volume = 0.2;
        audioFondo.play();
    }

    if (!eventosInicializados) {
        btnComprarBasica.addEventListener("click", function () { comprarTorre("basica"); });
        btnComprarPesada.addEventListener("click", function () { comprarTorre("pesada"); });
        btnCancelar.addEventListener("click", cerrarModal);
        btnReiniciar.addEventListener("click", reiniciarPartida);
        btnReiniciarVictoria.addEventListener("click", reiniciarPartida);
        btnSiguienteNivel.addEventListener("click", avanzarNivel);
        btnVolverMenuDerrota.addEventListener("click", volverAlMenu);
        btnVolverMenuVictoria.addEventListener("click", volverAlMenu);
        btnVolverMenuHud.addEventListener("click", volverAlMenu);
        eventosInicializados = true;
    }

    clearInterval(loopJuego);
    cargarNivel(nivelActual);
    dibujarMapa();
    spawnEnemigo();
    loopJuego = setInterval(actualizarJuego, 800);
}

function guardarEnHistorial(resultado) {
    var elementoNombre;
    var nombreJugador;
    var historialGuardado;

    elementoNombre = document.getElementById("hud-nombre");
    nombreJugador = (elementoNombre && elementoNombre.textContent) ? elementoNombre.textContent : "Anónimo";
    historialGuardado = obtenerHistorial();

    historialGuardado.unshift({
        nombre: nombreJugador,
        puntos: puntosJugador,
        resultado: resultado
    });

    if (historialGuardado.length > 5) {
        historialGuardado.pop();
    }

    localStorage.setItem("historialPartidas", JSON.stringify(historialGuardado));
}

function dibujarMapa() {
    var i;
    var j;
    var fila;
    var celdaValor;
    var celdaDiv;

    contenedorTablero.textContent = "";
    for (i = 0; i < mapaActivo.length; i++) {
        fila = mapaActivo[i];
        for (j = 0; j < fila.length; j++) {
            celdaValor = fila[j];
            celdaDiv = document.createElement("div");
            celdaDiv.classList.add("celda");
            celdaDiv.setAttribute("id", "celda-" + i + "-" + j);

            if (celdaValor === 0) {
                celdaDiv.classList.add("terreno");
            } else if (celdaValor === 1) {
                celdaDiv.classList.add("camino");
            } else if (celdaValor === 2) {
                celdaDiv.classList.add("slot-torre");
                celdaDiv.addEventListener("click", clickSlotTorre);
            }
            contenedorTablero.appendChild(celdaDiv);
        }
    }
}

function actualizarJuego() {
    var recordDerrota;
    var puntosMeta;
    var recordVictoria;

    if (vidasJugador <= 0) {
        clearInterval(loopJuego);
        spanPuntajeFinal.textContent = puntosJugador;

        recordDerrota = parseInt(localStorage.getItem("recordPuntos"), 10) || 0;
        if (puntosJugador > recordDerrota) {
            localStorage.setItem("recordPuntos", puntosJugador);
            localStorage.setItem("recordNombre", document.getElementById("hud-nombre").textContent);
        }

        guardarEnHistorial("Derrota");
        modalGameOver.classList.remove("oculto");
        return;
    }

    puntosMeta = (nivelActual === 1) ? 150 : 300;

    if (puntosJugador >= puntosMeta) {
        clearInterval(loopJuego);
        spanPuntajeVictoria.textContent = puntosJugador;

        recordVictoria = parseInt(localStorage.getItem("recordPuntos"), 10) || 0;
        if (puntosJugador > recordVictoria) {
            localStorage.setItem("recordPuntos", puntosJugador);
            localStorage.setItem("recordNombre", document.getElementById("hud-nombre").textContent);
        }

        if (nivelActual === 1) {
            tituloVictoria.textContent = "¡Nivel 1 Completado!";
            btnSiguienteNivel.classList.remove("oculto");
            btnReiniciarVictoria.classList.add("oculto");
        } else {
            tituloVictoria.textContent = "¡Victoria Definitiva!";
            btnSiguienteNivel.classList.add("oculto");
            btnReiniciarVictoria.classList.remove("oculto");
            guardarEnHistorial("Victoria");
        }

        modalVictoria.classList.remove("oculto");
        return;
    }

    dispararTorres();
    moverEnemigos();
}

function spawnEnemigo() {
    var esTanque;
    var vidaInicial;

    esTanque = (nivelActual === 2 && Math.random() < 0.3);
    vidaInicial = esTanque ? 150 : ((nivelActual === 1) ? 50 : 80);

    enemigos.push({
        pasoActual: 0,
        vida: vidaInicial,
        vidaMax: vidaInicial,
        tipo: esTanque ? "tanque" : "comun"
    });
}

function dispararTorres() {
    var i;
    var j;
    var torre;
    var disparoRealizado;
    var enemigo;
    var coordE;
    var distancia;
    var recompensaOro;
    var recompensaPuntos;

    for (i = 0; i < torresActivas.length; i++) {
        torre = torresActivas[i];
        disparoRealizado = false;

        for (j = 0; j < enemigos.length; j++) {
            if (disparoRealizado) {
                break;
            }

            enemigo = enemigos[j];
            if (enemigo.pasoActual > 0 && enemigo.pasoActual <= caminoActivo.length) {
                coordE = caminoActivo[enemigo.pasoActual - 1];
                distancia = Math.abs(torre.fila - coordE[0]) + Math.abs(torre.columna - coordE[1]);

                if (distancia <= torre.rango) {
                    enemigo.vida = enemigo.vida - torre.danio;
                    disparoRealizado = true;

                    if (enemigo.vida <= 0) {
                        recompensaOro = (enemigo.tipo === "tanque") ? 30 : 15;
                        recompensaPuntos = (enemigo.tipo === "tanque") ? 20 : 10;

                        enemigos.splice(j, 1);
                        j = j - 1;

                        oroJugador = oroJugador + recompensaOro;
                        puntosJugador = puntosJugador + recompensaPuntos;
                        hudOro.textContent = oroJugador;
                        hudPuntos.textContent = puntosJugador;
                    }
                }
            }
        }
    }
}

function moverEnemigos() {
    var enemigosPrevios;
    var k;
    var i;
    var enemigo;
    var coord;
    var celdaActual;
    var divEnemigo;

    enemigosPrevios = document.querySelectorAll(".enemigo");
    for (k = 0; k < enemigosPrevios.length; k++) {
        enemigosPrevios[k].parentNode.removeChild(enemigosPrevios[k]);
    }

    for (i = 0; i < enemigos.length; i++) {
        enemigo = enemigos[i];
        if (enemigo.pasoActual < caminoActivo.length) {
            coord = caminoActivo[enemigo.pasoActual];
            celdaActual = document.getElementById("celda-" + coord[0] + "-" + coord[1]);

            if (celdaActual !== null) {
                divEnemigo = document.createElement("div");
                divEnemigo.classList.add("enemigo");

                if (enemigo.tipo === "tanque") {
                    divEnemigo.classList.add("enemigo-tanque");
                }

                divEnemigo.style.opacity = Math.max(0.3, enemigo.vida / enemigo.vidaMax);
                celdaActual.appendChild(divEnemigo);
            }
            enemigo.pasoActual = enemigo.pasoActual + 1;
        } else {
            vidasJugador = vidasJugador - 1;
            hudVidas.textContent = vidasJugador;
            enemigos.splice(i, 1);
            i = i - 1;
        }
    }

    if (Math.random() < 0.35 && vidasJugador > 0 && puntosJugador < ((nivelActual === 1) ? 150 : 300)) {
        spawnEnemigo();
    }
}

function clickSlotTorre(evento) {
    celdaSeleccionada = evento.target;
    clearInterval(loopJuego);
    if (mensajeErrorTorre) {
        mensajeErrorTorre.classList.add("oculto");
    }
    modalTorre.classList.remove("oculto");

    if (nivelActual >= 2) {
        btnComprarPesada.classList.remove("oculto");
    } else {
        btnComprarPesada.classList.add("oculto");
    }
}

function cerrarModal() {
    if (celdaSeleccionada !== null) {
        if (mensajeErrorTorre) {
            mensajeErrorTorre.classList.add("oculto");
        }
        modalTorre.classList.add("oculto");
        celdaSeleccionada = null;
        clearInterval(loopJuego);
        loopJuego = setInterval(actualizarJuego, 800);
    }
}

function comprarTorre(tipo) {
    var costo;
    var danio;
    var rango;
    var claseCSS;
    var partesId;

    costo = (tipo === "basica") ? 50 : 100;
    danio = (tipo === "basica") ? 25 : 60;
    rango = (tipo === "basica") ? 2 : 3;
    claseCSS = (tipo === "basica") ? "torre-construida" : "torre-pesada";

    if (celdaSeleccionada === null) {
        return;
    }

    if (oroJugador >= costo) {
        oroJugador = oroJugador - costo;
        hudOro.textContent = oroJugador;

        celdaSeleccionada.classList.remove("slot-torre");
        celdaSeleccionada.classList.add(claseCSS);
        celdaSeleccionada.removeEventListener("click", clickSlotTorre);

        partesId = celdaSeleccionada.id.split("-");
        torresActivas.push({
            fila: parseInt(partesId[1], 10),
            columna: parseInt(partesId[2], 10),
            danio: danio,
            rango: rango
        });

        cerrarModal();
    } else if (mensajeErrorTorre) {
        mensajeErrorTorre.textContent = "Oro insuficiente para construir esta torre.";
        mensajeErrorTorre.classList.remove("oculto");
    }
}

function avanzarNivel() {
    modalVictoria.classList.add("oculto");

    if (oroJugador < 100) {
        oroJugador = 100;
    }
    hudOro.textContent = oroJugador;

    enemigos = [];
    torresActivas = [];
    celdaSeleccionada = null;

    clearInterval(loopJuego);
    cargarNivel(2);
    dibujarMapa();
    spawnEnemigo();
    loopJuego = setInterval(actualizarJuego, 800);
}

function reiniciarPartida() {
    oroJugador = 100;
    vidasJugador = 10;
    puntosJugador = 0;
    enemigos = [];
    torresActivas = [];
    celdaSeleccionada = null;
    nivelActual = 1;

    hudOro.textContent = oroJugador;
    hudVidas.textContent = vidasJugador;
    hudPuntos.textContent = puntosJugador;

    if (mensajeErrorTorre) {
        mensajeErrorTorre.classList.add("oculto");
    }
    modalGameOver.classList.add("oculto");
    modalVictoria.classList.add("oculto");

    clearInterval(loopJuego);
    cargarNivel(nivelActual);
    dibujarMapa();
    spawnEnemigo();
    loopJuego = setInterval(actualizarJuego, 800);
}

function volverAlMenu() {
    var menu;
    var partida;

    clearInterval(loopJuego);
    if (mensajeErrorTorre) {
        mensajeErrorTorre.classList.add("oculto");
    }
    modalGameOver.classList.add("oculto");
    modalVictoria.classList.add("oculto");
    modalTorre.classList.add("oculto");

    menu = document.getElementById("pantalla-menu");
    partida = document.getElementById("pantalla-partida");
    partida.classList.add("oculto");
    menu.classList.remove("oculto");

    contenedorTablero.textContent = "";

    oroJugador = 100;
    vidasJugador = 10;
    puntosJugador = 0;
    enemigos = [];
    torresActivas = [];
    celdaSeleccionada = null;
    nivelActual = 1;

    if (audioFondo) {
        audioFondo.pause();
        audioFondo.currentTime = 0;
    }

    mostrarRecord();
}

function mostrarRecord() {
    var elementoRecord;
    var recordGuardado;
    var nombreGuardado;

    elementoRecord = document.getElementById("texto-record");
    if (elementoRecord) {
        recordGuardado = parseInt(localStorage.getItem("recordPuntos"), 10) || 0;
        nombreGuardado = localStorage.getItem("recordNombre") || "Nadie";
        if (recordGuardado > 0) {
            elementoRecord.textContent = "Récord: " + recordGuardado + " pts (" + nombreGuardado + ")";
        } else {
            elementoRecord.textContent = "Récord Histórico: 0";
        }
    }
}