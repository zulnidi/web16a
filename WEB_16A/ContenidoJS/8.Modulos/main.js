"use strict";

import { potencia, factorial } from "./Operaciones.js";
import {filtaraPares} from "./others.js";
import {cuadrados} from "./others.js";

console.log(potencia(2,6));
console.log();

const myArray =[2,3,4,5,6,7,8,9,10];
const myArrayNew = filtaraPares(myArray);
console.log("Array filtado por pares; ", myArrayNew);
const myArrayCuadrados = cuadrados(myArray);
console.log("Array de cuadrados: ", myArrayCuadrados);