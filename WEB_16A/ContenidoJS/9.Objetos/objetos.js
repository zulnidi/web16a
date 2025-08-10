"use strict";
//1. Objeto Literal de js
//{} objeto 
let curso ={
    nombre : "JavaScrip",
    duracion: "60",
    nivel: "medio",
    capacidad: "20",
}
//console.log(curso.capacidad, curso.duracion);
//2. Objeto constructor
function persona(name, lastName, age){
    this.nombre = name;
    this.apellido = lastName;
    this.edad = age;
}
//Instaciar -> crear
let myPerson = new persona("Nata","Farfan", 18);
//console.log(myPerson);

const nombreLibro ="IT";
const genero = "Terror";
const editorial = "fama";

const libro ={
    nombreLibro,
    genero,
    editorial,
    escribir:()=>{
        return `El libro es ${nombreLibro} del género ${genero} y lo consigue en la editorial ${editorial}`
    }
}

//console.log(libro.escribir());
//console.log("******************************************")
//console.log(Object.values(libro));
//console.log(Object.keys(curso));
console.log("******************************************")
//Volver iterable un objeto
//Object.entries(libro).forEach(([key, value])=>console.log(key,value));
//iterables 
//Los arreglos y las cadenas de caracteres son iterables
//Ahora los objetos dirrectamente no podemos iterarlos
//Los iterables son un protocolo que se puede aplicar a cualqiier arreglo
//const arreglo =[1,"6",3.3,false,"Hola"];
//const myIterator = arreglo[Symbol.iterator]();
//console.log(myIterator)
//console.log(myIterator.next());
let color ={
    nombre: "Rojo Fuerte",
    color: "Rojo",
    marca:"PrismaColor",
};

//for(let c of arreglo){
    //console.log(c);
//}

color[Symbol.iterator]= function(){
    Object.entries(color).forEach(([key, value])=>console.log(key,value));
    console.log(Object.values(color));
}