/*
function aviso(result) {
    console.log("He terminado!!!!!!, la respuesta es: ", result);
}

async function add(a, b) {
    await new Promise(resolve => setTimeout(resolve, 10000)); //Esperar 10 segundos
    const result = a + b;
    console.log(result);
    callback(result);
}

add(5, 7, aviso);

let a = [1, 2, 3];

function imprima(item) {
    console.log(item);
}

a.forEach((item) => console.log(item)); //arrow function

*/

// fetch es una función asincrónica - no tenemos control de cuando vamos a recibir la info.

const a = fetch('https://rickandmortyapi.com/')
    .then(response => {
        response.json().then(data => {
            console.log(data);
        });
    }); //esto es un callback

const b = await fetch('https://rickandmortyapi.com/');

//var: usadas en cualquier nivel que estan por fuera de cualquier funcion.
//let: solo tienen alcance en la funcion en la que se declaran, no existen fuera de la función.
//const: tmb funciona solo dentro de la funcion, y su valor no puede modificarse.


// flujos de control: se ejecutan en un orden específico que nosotros asignamos. son los for, if, while y do while.
// cambian en el orden en el que se ejecutaría un código. 
