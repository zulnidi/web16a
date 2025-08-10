"use strict";
const promesa = new Promise((resolve, reject)=>{
    //Consummir un servicio a través del protocolo HTTP
    const request = new XMLHttpRequest();
    //(Tipo de consumo, url)
    request.open("GET", "https://jsonplaceholder.typicode.com/posts");
    request.onload = function(){
        if(request.status == 200){//200 ok 500 ...
            resolve(JSON.parse(request.response));
        }else{
            reject();
        }
    };
    request.send();
});

promesa
    .then(resolve=>{
        console.log(resolve)
    })
    .catch(error=>{
        console.error(error,reject);
    })
    .finally(console.info("Se ha finalizado la promesa"))
