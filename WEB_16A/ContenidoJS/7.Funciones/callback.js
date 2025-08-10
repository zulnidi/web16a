let mensaje = "Uniempresarial";

const saludo = function(msn){
    console.log(`Hola estudiantes de ${msn}`);
}
const ejecutoSaludo = (callback,otherMsn)=>{
    callback(otherMsn);
}






//Invocacion
ejecutoSaludo(saludo,mensaje);
