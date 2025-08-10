"use strict"

//Para indicar que estamos modularizando tenemos que importar y exportar
function operacionPotencia(base,potencia){
    return Math.pow(base,potencia);
}

const operacionFactorial = ()=>{
    //Se inicializa en 1 porque vamos acumulando las multiplicaciones y todo numero multiplicado con 0 es 0
    let resultado = 1;
    for(let i=1; i<=10; i++){
        resultado *=i; //Acumulador
    }
    return resultado;
}

export{operacionPotencia as potencia, operacionFactorial as factorial};