//Funciones Anonimas y autoinvocACION
//primer parentesis, los parametros para la funcioN
//segundo parentesis autoinvocar 
(()=>{
    alert("Hola Soy funcion anonima autoinvocada");
})();

(function(){
    console.log("Hola Soy otra funcion anonima autoinvocada");
})();
//Funcion anonima cuando se asigna una variable o no es autoinvocada
const funcionAnonima = function(nombre){
    console.log(`Hola ${nombre}`);
}
funcionAnonima("Natalia");

const funcionAnonimaFlecha = (nombre) => {
    console.log(`Hola ${nombre}`);
}
funcionAnonimaFlecha("Nata");
