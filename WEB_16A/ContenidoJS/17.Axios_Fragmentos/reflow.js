"use strict";
const listado = document.getElementById(list_utiles)
const arrayUtiles = [`CUADERNO`,`LAPIZ`,`BORRADOR`,`MARCADOR`,`LAPICERO`,`CARTULINA`];
arrayUtiles.forEach(e=>{
    const li = document.createElement("li");
    li.innerHTML = `<b>${e}</b>`;
    listado.appendChild(li);
})