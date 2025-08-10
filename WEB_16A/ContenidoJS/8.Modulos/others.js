//Los arreglos tienen varios métodos que permiten manipolarlos: Filter
//map, reduce, forEach, find, some, every, sort, findindex, map filter,etc. Consultar
// 

const buscarElemento =(data) =>{
    let result= data.filter((e)=> e % 2 === 0 );
    return result;
}
const generarCuadrados =(data)=>{
    return data.mao((e)=> e * e);
}

export{
    buscarElemento as filtaraPares,
    generarCuadrados as cuadrados
}