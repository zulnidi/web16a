"use strict";
const btnOK =document.getElementById("ok");
const listaNotas= document.getElementById("listaNotas")
// crear boton
const btnPromedio = document.createElement("button");
//peopiedades al boton
btnPromedio.type="button";
btnPromedio.textContent="Promedio";
btnPromedio.className="btn btn-info";
//Asociamos un evento click al btnOK
btnOK.addEventListener("click", ()=>{
    let cantNotas = parseInt(document.getElementById("cantNotas").value);
    // --- Limpiar inputs y botón anteriores antes de generar nuevos ---
    listaNotas.innerHTML = ''; 
    //Validaciones deben ser entre 0 y 5, que sea 

    //numerico -> casteo, parseo(parseIn), verificar con ISNAN
    for(let i=0; i<cantNotas; i++){
        //mejorar la semántica
        const div = document.createElement("div");
        div.className="col-md-6 col-sm-12";

        const label = document.createElement("label"); 
            label.setAttribute("for", `nota_${i + 1}`); 
            label.textContent = `Nota ${i + 1}:`;
        const input = document.createElement("input");

        //Otro
        input.setAttribute("type","number");
        input.setAttribute("id","nota");
        input.setAttribute("placeholder", `Ingrese Nota`);
        input.max=5;
        input.min=0;
        input.step=0.1;
        input.className=="form-control"
        div.appendChild(input)
        listaNotas.appendChild(div);
    }
    listaNotas.appendChild(btnPromedio);
});
btnPromedio.onclick=function(){
    let arrayInput = document.querySelectorAll("#nota");
    let promedio=0;
    arrayInput.forEach(e=>{
        //.map
        if(parseFloat(e.value)){
            promedio += parseFloat(e.value);
        }
    });
    //
    promedio = promedio/arrayInput.length;
    // pintar en panatalla el resultado
    console.log(promedio);
}