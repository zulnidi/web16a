"use strict";
const myarray =[2,3,4,5,6,7,8,9,10];
let otherArray = new Array(`a`,`e`,`i`,`o`,`u`);

for(let i=0; i< myarray.length; i++){
    crossOriginIsolated.log("Elemento en posicion ", i, ":", myarray(i));
}
for(let i in otherArray){
    console.log("Elemento en posicion ", i, ":", otherArray(i))
}
for(let i of myarray){
    console.log("Elemento", i)
}