"use strict";

import { resultadoDiv } from './domRefs.js';

function calcularPromedio() {
  const inputs = document.querySelectorAll('input[name="nota"]');
  const valores = [];

  inputs.forEach(input => {
    const val = parseFloat(input.value);
    if (!isNaN(val)) valores.push(val);
  });

  if (valores.length === 0) {
    resultadoDiv.textContent = "Debe ingresar al menos una nota válida.";
    resultadoDiv.classList.remove('d-none', 'alert-success');
    resultadoDiv.classList.add('alert-danger');
    return;
  }

  const promedio = valores.reduce((a, b) => a + b, 0) / valores.length;
  resultadoDiv.textContent = `El promedio es: ${promedio.toFixed(2)}`;
  resultadoDiv.classList.remove('d-none', 'alert-danger');
  resultadoDiv.classList.add('alert-success');
}

export { calcularPromedio };
