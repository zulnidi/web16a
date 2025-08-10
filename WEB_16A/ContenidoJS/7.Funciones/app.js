"use strict";
//1. Clasica

//Siempre con () ya que siempre recibire parametros
//Las funciones siempre van a cumplir con una tarea
function operacionPotencia(base,potencia){
    return Math.pow(base,potencia);
}

// Invocaion llamar función
const result = operacionPotencia(2,6);
console.info(result);
console.log(operacionPotencia(10,4));

//2. Flecha
// retorna y opera
const operacionFactorial = ()=>{
    let resultado = 1;
    for(let i=1; i<=10; i++){
        resultado *=i; //Acumulador
    }
    return resultado;
}
//Flecha
const operacionSuma=(num1,num2)=> num1 + num2;

//Invocacion o llamado de funcion
console.log(operacionFactorial(44));

//3. Funcion de tipo objeto
const numero1 = 10;
const numero2 = 2;
//Entre comillas y separados por coma
const suma = new Fuction("num1", "num2", "return num1 + num2");
console.log(result1(numero1,numero2));
