"use strict"
//Contadores -> el valor varia y se suma o multiplica, el valor de incremento(de uno en uno o dos en dos etc)
let contador =0;


//Acumuladores
let edades = 0;

//bucle
for(let i=0;i<3;i++){
    let edad = prompt("Introduce tu edad") + edades;
    edades +=edad //sumas progresivas
    contador++; //contar
} 

alert("El promedio de edad es: " + (edades/contador));
