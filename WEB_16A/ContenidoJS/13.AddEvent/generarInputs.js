"use strict";

import { cantidadInput, okBtn, inputsContainer, resultadoDiv } from './domRefs.js';

function generarInputsSegunCantidad() {
  const cantidad = parseInt(cantidadInput.value);
  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Ingrese un número válido.");
    return;
  }

  inputsContainer.innerHTML = "";
  resultadoDiv.classList.add('d-none');

  for (let i = 0; i < cantidad; i++) {
    const input = document.createElement('input');
    input.type = 'number';
    input.className = 'form-control';
    input.placeholder = `Nota ${i + 1}`;
    input.name = 'nota';
    input.min = 1;
    input.max = 5;
    inputsContainer.appendChild(input);
  }
}

function asignarEventoGenerarInputs() {
  okBtn.addEventListener('click', generarInputsSegunCantidad);
}

export { generarInputsSegunCantidad, asignarEventoGenerarInputs };
