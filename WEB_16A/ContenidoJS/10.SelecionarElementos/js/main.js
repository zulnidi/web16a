"use strict";
/*Seleccionar elementos del DOM
1. getElementenById - getElementoByClassName - getElementesByTagName
2. querySelector(#id) - querySelector(.class) - querySelector(nav) - queySelectprAll
diferencia get es especifico, query selector necesita el parametro por lo cual "retrasa",
el GET es mas rápido
*/

let titulo = document.getElementsByTagName("h1");
let tituloquery = document.querySelector("h1");
console.log(titulo);

const menu = document.getElementById("menu");
const menu2 = document.querySelector("#menu");
console.log(menu);

const secciones = document.getElementsByClassName("seccion");
const seccionesQuery = document.querySelectorAll(".seccion");
console.log(secciones)