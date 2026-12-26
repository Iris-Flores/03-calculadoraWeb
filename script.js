const pantalla = document.getElementById("pantalla");
const botonesNumeros = document.querySelectorAll(".numero");
const botonesOperadores = document.querySelectorAll(".operador");
const botonIgual = document.getElementById("igual");
const botonLimpiar = document.getElementById("limpiar");
const botonBorrar = document.getElementById("borrar");
const botonDecimal = document.getElementById("decimal");
let primerNumero = 0;
let operacion = "";

botonesNumeros.forEach(function (boton) {
    boton.addEventListener("click", function(){
        const numero = boton.dataset.numero;

        if (pantalla.value === "0") {
            pantalla.value = numero;
        } else {
            pantalla.value += numero;
        }
    });
});

botonesOperadores.forEach(function(boton){
    boton.addEventListener("click", function(){
        primerNumero = Number(pantalla.value);
        operacion = boton.dataset.operacion;

        pantalla.value = "0";
    });
});

botonIgual.addEventListener("click", function(){
    const segundoNumero = Number(pantalla.value);
    let resultado = 0;
    if (operacion === "+") {
        resultado = primerNumero + segundoNumero;
    }
    else if (operacion === "-"){
        resultado = primerNumero - segundoNumero;
    } else if (operacion === "*") {
        resultado = primerNumero * segundoNumero;
    } else if (operacion === "/") {
        if (segundoNumero === 0) {
            pantalla.value = "Error";
            return;
        }

        resultado = primerNumero / segundoNumero;
    }
    pantalla.value = resultado;
});

botonLimpiar.addEventListener("click", function(){
    pantalla.value = "0";
    primerNumero = 0; 
    operacion = "";
});

botonBorrar.addEventListener("click", function(){
    if(pantalla.value.length > 1){
        pantalla.value = pantalla.value.slice(0, -1);
    } else {
        pantalla.value = "0";
    }
});

botonDecimal.addEventListener("click", function(){
    if (!pantalla.value.includes(".")) {
        pantalla.value += ".";
    }
});