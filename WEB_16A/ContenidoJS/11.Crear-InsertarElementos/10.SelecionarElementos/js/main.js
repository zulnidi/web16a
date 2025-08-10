"use strict";
/*Crear e insertarb elementos del DOM */

const articuloPatos = document.createElement("article");
//Atributos
articuloPatos.id ="art-duck";
articuloPatos.className ="articulos";
articuloPatos.style ="color:clue; background-color: lightblue; padding: 10px; margin: 10px; border-radius:5px;";
//Insertar parrafo en el articulo
const parrafoPatos = document.createElement("p");
parrafoPatos.textContent="Los patos son aves que pertenecen a la famlia de los animales";

//insertar el elemento en el DOM
document.body.appendChild(articuloPatos);
//Insertar parrafo en el articulo
articuloPatos.appendChild(parrafoPatos);
//Necesit otro parrafo pero cno puedo copiarlo de forma
//convencional si no que tengo que hacerlo a traves de la clonacion
const parrafoRoedores = parrafoPatos.cloneNode(true);
parrafoRoedores.textContent = "<i>Los roedores</i><b> son un orden de mamiferos</b><pre> caracterizados por sus incisivos en crecimiento continuo</pre>";
parrafoRoedores.innerHTML = "<i>Los roedores</i><b> son un orden de mamiferos</b><pre> caracterizados por sus incisivos en crecimiento continuo</pre>"
articuloPatos.appendChild(parrafoRoedores);
