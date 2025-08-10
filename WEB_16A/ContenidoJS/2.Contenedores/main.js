/*Modos de trabajar en javascrip
1. Slooping
2. Modo estricto (trict)
*/

'use strict'; // Modo estricto, ayuda a evitar errores comunes y mejora la seguridad del código
/**
 * Contenedores: var-> global, let-> local, const-> constante-local
 */
var vari1 ="23"; //No usar
let vari2 ="Hola";
const vari3 = "Soy una constante";
if(true){
    var vari1=23;
    var num1 =10;
    let vari2 =50;
    console.log(vari2);
    vari3 =45;
}
/*Por favor no usar var*/
console.log(vari1, " ", vari2);
console.log(num1)// num1 es accesible porque se declaró con var, que es global
