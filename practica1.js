//1

function contarVocales(texto) {
    let resultado = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i].toLowerCase();
        if (resultado[letra] !== undefined) {
            resultado[letra]++;
        }
    }
    return resultado;
}
let obj = contarVocales("euforia");
console.log(obj); 

//2

function invertirTexto(texto) {
    let invertido = "";
    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }
    return invertido;
}

let cad = invertirTexto("abcd");
console.log(cad); 

//3

function separarParesImpares(arreglo) {
    let resultado = { pares: [], impares: [] };
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] % 2 === 0) {
            resultado.pares.push(arreglo[i]);
        } else {
            resultado.impares.push(arreglo[i]);
        }
    }
    return resultado;
}
let obj3 = separarParesImpares([1, 2, 3, 4, 5]);
console.log(obj3);

//4

function mayorYMenor(arreglo) {
    let mayor = arreglo[0];
    let menor = arreglo[0];
    for (let i = 1; i < arreglo.length; i++) {
        if (arreglo[i] > mayor) mayor = arreglo[i];
        if (arreglo[i] < menor) menor = arreglo[i];
    }
    return { mayor: mayor, menor: menor };
}
let obj4 = mayorYMenor([3, 1, 5, 4, 2]);
console.log(obj4);

//5

function esPalindromo(cadena) {
    let texto = cadena.toLowerCase();
    let invertido = "";
    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }
    return texto === invertido;
}
console.log(esPalindromo("oruro"));
console.log(esPalindromo("hola")); 

//6

function tomarDosPrimeros(arreglo) {
    let [primero, segundo] = arreglo;
    return { primero: primero, segundo: segundo };
}
let obj6 = tomarDosPrimeros([10, 20, 30, 40]);
console.log(obj6); 

//7

function restoElementos(arreglo) {
    let [ , , ...resto] = arreglo; 
    return resto;
}
let obj7 = restoElementos([10, 20, 30, 40, 50]);
console.log(obj7); 

//8

function ejecutarCallback(callback) {
    setTimeout(function() {
        callback();
    }, 2000); 
}
ejecutarCallback(function() {
    console.log("¡Callback ejecutado después de 2 segundos!");
});

//9

function promesaExito() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            resolve("¡Promesa resuelta con éxito después de 3 segundos!");
        }, 3000); 
    });
}
promesaExito().then(function(mensaje) {
    console.log(mensaje);
});

//10

/* Callback:
Es conveniente usarla cuando la tarea es simple y no depende de otras tareas asíncronas.
Por ejemplo:
- Ejecutar algo después de un temporizador (setTimeout).
- Responder a un evento de usuario (clic, cambio de input).
Osea cuando solo necesitas que algo ocurra después de otra acción, sin complicaciones.

Promesa:
Ea conveniente cuando la tarea es más compleja o depende de otras tareas como:
- Operaciones que tardan (como descargar datos de un servidor).
- Encadenar varias tareas en orden.
- Manejar errores de forma más clara.
Osea cuando necesitas un flujo asíncrono más organizado y confiable.
*/

//11

function paso1() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Paso 1 completado"), 1000);
    });
}
function paso2(resultadoAnterior) {
    return new Promise(resolve => {
        setTimeout(() => resolve(resultadoAnterior + " → Paso 2 completado"), 1000);
    });
}
function paso3(resultadoAnterior) {
    return new Promise(resolve => {
        setTimeout(() => resolve(resultadoAnterior + " → Paso 3 completado"), 1000);
    });
}
paso1()
  .then(resultado => paso2(resultado))
  .then(resultado => paso3(resultado))
  .then(final => console.log("Encadenamiento:", final));

//12

// Ejercicio 12: Callback Hell
function tarea1(callback) {
    setTimeout(() => {
        console.log("Tarea 1 completada");
        callback();
    }, 1000);
}
function tarea2(callback) {
    setTimeout(() => {
        console.log("Tarea 2 completada");
        callback();
    }, 1000);
}
function tarea3(callback) {
    setTimeout(() => {
        console.log("Tarea 3 completada");
        callback();
    }, 1000);
}
tarea1(() => {
    tarea2(() => {
        tarea3(() => {
            console.log("Todas las tareas completadas (Callback Hell)");
        });
    });
});

//con promesas y async/await

function tarea1Promise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Tarea 1 completada");
            resolve();
        }, 1000);
    });
}
function tarea2Promise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Tarea 2 completada");
            resolve();
        }, 1000);
    });
}
function tarea3Promise() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Tarea 3 completada");
            resolve();
        }, 1000);
    });
}
async function ejecutarTareas() {
    await tarea1Promise();
    await tarea2Promise();
    await tarea3Promise();
    console.log("Todas las tareas completadas (Async/Await)");
}
ejecutarTareas();


//13

// Promesas encadenadas
function getData(num) {
    return new Promise(resolve => {
        setTimeout(() => resolve("Datos recibidos " + num), 1000);
    });
}

getData(1)
  .then(res1 => {
    console.log(res1);
    return getData(2);
  })
  .then(res2 => {
    console.log(res2);
    return getData(3);
  })
  .then(res3 => {
    console.log(res3);
    console.log("Todas las promesas resueltas");
  });

// Con async/await

async function obtenerDatos() {
    const res1 = await getData(1);
    console.log(res1);
    const res2 = await getData(2);
    console.log(res2);
    const res3 = await getData(3);
    console.log(res3);
    console.log("Todas las promesas resueltas con async/await");
}
obtenerDatos();

//14

function promesaEjemplo() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Promesa resuelta"), 1000);
    });
}
function usarConCallback(callback) {
    promesaEjemplo().then(resultado => callback(resultado));
}
usarConCallback(function(res) {
    console.log("Usando promesa como callback:", res);
});

//15

function conCallback(callback) {
    setTimeout(() => {
        callback("Resultado desde callback");
    }, 1000);
}
function callbackComoPromesa() {
    return new Promise(resolve => {
        conCallback(resultado => resolve(resultado));
    });
}
callbackComoPromesa().then(res => console.log("Callback convertido a promesa:", res));

//16

// Función con promesas
function obtenerNumero() {
    return new Promise(resolve => {
        setTimeout(() => resolve(42), 1000);
    });
}
obtenerNumero().then(num => {
    console.log("Número con promesa:", num);
});

// con async/await

async function mostrarNumero() {
    const num = await obtenerNumero();
    console.log("Número con async/await:", num);
}

mostrarNumero();


