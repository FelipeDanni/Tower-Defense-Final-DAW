# Documentación: Prompts IA - Examen Final DAW

## 1. Herramienta y Modelo Utilizados
* **Herramienta:** Gemini (Google).
* **Modelo:** Gemini Flash.

---

## 2. Prompts Relevantes, Respuestas y Explicación del Uso

### Prompt 1: Arquitectura y Maquetación Flexbox
* **Instrucción dada a la IA:**  
  *"Generá la estructura inicial en HTML5 y una hoja de estilos `game.css` utilizando exclusivamente Flexbox (sin usar Grid ni Float) para renderizar un tablero interactivo de 10x6 celdas en un juego de defensa de torres, separando terrenos, caminos y slots de construcción."*
* **Respuesta / Fragmento generado:**

```css
#tablero-juego {
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    height: 420px;
}

.celda {
    width: 10%;
    height: 16.666%;
    display: flex;
    justify-content: center;
    align-items: center;
}
```

* **Explicación del uso:**  
  Se utilizó para armar la grilla bidimensional de 60 celdas cumpliendo la restricción de usar solo CSS Flexbox junto con `box-sizing: border-box` en `reset.css`, sin recurrir a CSS Grid ni Float.

---

### Prompt 2: Motor del Juego y Rango de Disparo en ES5
* **Instrucción dada a la IA:**  
  *"Diseñá la lógica de actualización del juego en JavaScript puro (ES5) con `use strict` usando un `setInterval` de 800 ms que mueva enemigos sobre una matriz de coordenadas, calcule el rango de disparo de cada torre con Distancia de Manhattan y actualice el DOM dinámicamente."*
* **Respuesta / Fragmento generado:**

```javascript
if (enemigo.pasoActual > 0 && enemigo.pasoActual <= caminoActivo.length) {
    coordE = caminoActivo[enemigo.pasoActual - 1];
    distancia = Math.abs(torre.fila - coordE[0]) + Math.abs(torre.columna - coordE[1]);

    if (distancia <= torre.rango) {
        enemigo.vida = enemigo.vida - torre.danio;
        disparoRealizado = true;
    }
}
```

* **Explicación del uso:**  
  Asistencia para estructurar el bucle discreto (`actualizarJuego`), el cálculo de alcance ortogonal sin `Math.sqrt()` (daño directo por tick) y el manejo seguro del índice al eliminar enemigos con `splice()`, respetando la sintaxis ES5 (`var`, funciones tradicionales y operadores estrictos).

---

### Prompt 3: Persistencia en LocalStorage y Validación de Formulario
* **Instrucción dada a la IA:**  
  *"Implementá funciones en JavaScript ES5 para guardar el récord y el historial de las últimas 5 partidas en `localStorage`, además de validar un formulario de contacto con expresiones regulares (Regex) para nombre alfanumérico, correo válido y mensaje de más de 5 caracteres sin usar alertas bloqueantes."*
* **Respuesta / Fragmento generado:**

```javascript
regexAlfanumerico = /^[a-zA-Z0-9]+$/;
regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

if (errores.length > 0) {
    mensajeErrorContacto.textContent = errores.join(" | ");
    mensajeErrorContacto.classList.remove("oculto");
} else {
    urlMailto = "mailto:" + destinatario + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
    window.location.href = urlMailto;
}
```

* **Explicación del uso:**  
  Se aplicó para serializar y recuperar el historial con `JSON.stringify` / `JSON.parse` (protegido con `try/catch`), validar el formulario exclusivamente desde JavaScript mostrando errores en el DOM y abrir el cliente de correo predeterminado mediante `mailto:`.