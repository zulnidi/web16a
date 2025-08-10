"use strict";

import { calcularPromedio } from './calcularPromedio.js';
import { btnPropiedad, btnAddEvent } from './domRefs.js';

// Evento desde HTML (por atributo onClick)
function promedioHtml() {
  calcularPromedio();
}

// Evento por propiedad del botón
function asignarEventoPropiedad() {
  btnPropiedad.onclick = () => calcularPromedio();
}

// Evento por addEventListener
function asignarEventoAddListener() {
  btnAddEvent.addEventListener('click', () => calcularPromedio());
}

export {
  promedioHtml,
  asignarEventoPropiedad,
  asignarEventoAddListener
};
