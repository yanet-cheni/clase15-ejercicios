// Ejercicio 1 -

let personajesVideoJuegos = ["Link", "Zelda"];

personajesVideoJuegos.push("Mario");
personajesVideoJuegos.push("Luigi")

console.log(personajesVideoJuegos);

//Ejercicio 2 -

let listaInvitados = ["Ana ", "Juan ", "Carlos ", "Sofía "];

let invitadoAusente = listaInvitados.pop();

console.log("Invitado ausente " + invitadoAusente);
console.log("Lista de invitados actualizada: " + listaInvitados)

//Ejercicio 3- 

let atencionPrioritariaVeterinaria =  ["Perro ", "Gato ", "Conejo "];

atencionPrioritariaVeterinaria.unshift("Hámster ");

console.log("Atencion Prioritaria, siguiente : " + atencionPrioritariaVeterinaria[0]);
console.log("Lista de espera para atencion: " + atencionPrioritariaVeterinaria);

//Ejercicio 4-

let listaPalabras = ["JavaScript", "es", "divertido"];

let espacioEntrePalabras = listaPalabras.join(" ");

console.log(espacioEntrePalabras);

//Ejercicio 5-

let listaColores = ["Rojo", "Verde", "Azul", "Amarillo"];

console.log("El color que buscas se encuentra en la posición: " + listaColores.indexOf( "Azul"));

//Ejercicio 6-

let listaNumeros =  [2, 5, 7, 2, 8, 7];

console.log("El número 7 que buscas esta en la posición: " + listaNumeros.lastIndexOf(7));

//Ejercicio 7-

let opcionesDeComida =  ["Pizza", "Hamburguesa", "Tacos"];

opcionesDeComida.includes("Sushi");

console.log("LA COMIDA SE ENCEUNTRA EN LAS OPCIONES: " + opcionesDeComida.includes("Sushi"));

//Ejercicio 8-

let frase =  "Los gatos son geniales";

console.log(frase.slice(4, 10));

//Ejercicio 9-

let frase1 = " Hola, mundo! ";
console.log(frase1);
console.log(frase1.trim());

//Ejercicio 10-

let frase2 = "Me gusta el invierno";

console.log(frase2.replace("invierno" , "verano"));

//Ejercicios extras- (Gestión de inventario de una tienda)

let inventario = ["Laptop", "Teclado", "Mouse", "Monitor"];

inventario.push( "Impresora");

console.log(inventario);

console.log("Se encuentra en el inventario: " + inventario.includes("Tablet"));

let eliminarPrimerElemento = inventario.shift();

let espaciosConComas = inventario.join(" , ")

console.log("Inventario actualizado: " + espaciosConComas);

// Ejercicios extras - Clasificación de palabras según su longitud

let oracion = 'JavaScript es un lenguaje poderoso y versátil';

console.log(oracion.split(' '));

let oracionArray = oracion.split(' ');

//console.log(oracionArray[0].length);
for (let i = 0; i < oracionArray.length; i++) {
    if( oracionArray[i].length >= 5){
        console.log("Palabra larga: " + oracionArray[i]);
    }else{
        console.log("Palabra corta:  " + oracionArray[i]);
    }
    
}

//Ejercicio extra - Simulador de una cola de atención al cliente

let listaEsperaCliente =  ["Ana", "Carlos", "VIP", "Sofía", "Juan"];

for (let i = 0; i < listaEsperaCliente.length; i++) {

    if (listaEsperaCliente[i] === "VIP") {
        console.log("Tiene prioridad de atencion")
    }else{
    console.log("Puesto " + (i+1) + " para ser atendido " + listaEsperaCliente[i]);
}
    
}

console.log("Se atendieron: " + listaEsperaCliente.length + " clientes" );