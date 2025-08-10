"user strict";

let numero1= 3;
let numero2 =10;
let numero3 = 2;

if(numero1 % numero3 ===0){
    console.log("es par");

}else if(numero1 % 3===0){
    console.log("Es divisible por 3");
    if(numero2 % 2 ===0 && numero2 % 3 ===0){
        console.log("Numero2 es par y multiplo de 3");
    }
}
let nota =2.5; 
switch(true){
    case(nota>=0 && nota<3):
    console.log("Reprobada");
    break;
    case(nota>=3 && nota <=5):
    console.log("Aprobado")
}
//Bluces 
console.log("*********************While*********************");
let contador =10;
while(contador>=0){
    console.log("Contador: ", contador)
    contador--;
}
//Al menos una vez se corre
console.log("*********************Do - While*********************");
do{
    console.log("Conntador: ",+ contador)
    contador++;
} while(contador>=10);
console.log("*********************For*********************");

for(let i=0;i<100;i++){ 
    console.log("Iterador: ",i);
}
//Ternario: abreviacion de if else

    let resultado =(numero1>0)? "Es positivo" : "Es negativo";
    console.log("Resultado del ternario es: ", resultado);
//Nullish ?? cuando hay probabilidad de que el valor sea nulo
let valor = null;
resultado = valor == null ? "Es nulo" : "No es nulo";
console.log("El resultado del valor es: ", resultado);
resultadp = valor ?? "No es nulo";
console.log("El resultado del valor comparado es: ", resultado);