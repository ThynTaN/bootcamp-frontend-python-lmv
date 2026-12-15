// TODO: Resolver los siguientes 30 ejercicios para el lunes y compartir conmigo su repositorio con las soluciones en el canal Frontend - Retos #semana-05.

// Ejercicio 1: Contar vocales
// Descripción: Retorna cuántas vocales contiene un texto dado, sin importar mayúsculas.

function contarVocales(texto) {
    const vocales = 'aeiouáéíóú'
    let contador = 0

    for (let i = 0; i < texto.length; i++) {
        const letra = texto[1].toLowerCase()

        if (vocales.includes(letra)) {
            contador = contador + 1
        }
    }
    return contador
}

// function contarVocales(texto) {
//   return [...texto.toLowerCase()].filter(c => 'aeiou'.includes(c)).length;
// }

console.log('Ejercicio 1: Contar vocales')
console.log(contarVocales('Hola Mundo')) //  → 4
console.log(contarVocales('AEIOU')) //  → 5
console.log(contarVocales('xyz')) // → 0
console.log(contarVocales('Programación')) //  → 5

// Ejercicio 2: Eliminar duplicados
// Descripción: Elimina elementos duplicados de un array manteniendo el orden.

function eliminarDuplicados(arr = []) {
  // return [...new Set(arr)]

  const resultado = []

  for (let i = 0; i < arr.length; i++) {
    if(!resultado.includes(arr[i])) {  // si no se encuentra arr[i] en resultado entonces lo agrego a resultado
      resultado.push(arr[i])
    }
  }

  return resultado
}

console.log('Ejercicio 2: Eliminar duplicados')
console.log(eliminarDuplicados([1,2,2,3])) // → [1,2,3]
console.log(eliminarDuplicados(['a', 'b', 'a'])) // → ['a','b']
console.log(eliminarDuplicados([])) // → []
console.log(eliminarDuplicados([true, false, true])) // → [true, false]

// Ejercicio 3: Invertir texto
// Descripción: Invierte una cadena de texto.

function invertirTexto(texto = '') {
  return texto;
}

console.log('Ejercicio 3: Invertir texto')
console.log(invertirTexto('hola')) // → 'aloh'
console.log(invertirTexto('123')) // → '321'
console.log(invertirTexto('')) // → ''

// Ejercicio 4: Sumar array
// Descripción: Retorna la suma total de todos los números en un array.

function sumarArray(arr = []) {
  return arr.reduce(function (acumulador, numeroActual) {
    return acumulador + numeroActual
  }, 0);
}

console.log('Ejercicio 4: Sumar array')
console.log(sumarArray([1,2,3])) // → 6
console.log(sumarArray([])) // → 0
console.log(sumarArray([-1, 1])) // → 0

// Ejercicio 5: Celsius a fahrenheit
// Descripción: Convierte grados Celsius a Fahrenheit.

function celsiusAFahrenheit(c = 0) {
  return c;
}

console.log('Ejercicio 5: Celsius a fahrenheit')
console.log(celsiusAFahrenheit(100)) // → 212
console.log(celsiusAFahrenheit(-40)) // → -40
console.log(celsiusAFahrenheit(0)) // → 32


// Ejercicio 6: Es palindromo
// Descripción: Retorna true si un texto es un palíndromo (ignora espacios y mayúsculas).

function esPalindromo(texto = '') {
  return false;
}

console.log('Ejercicio 6: Es palindromo')
console.log(esPalindromo('Hola')) // → false
console.log(esPalindromo('A man a plan a canal Panama')) // → true
console.log(esPalindromo('Anita lava la tina')) // → true

// Ejercicio 7: Elementos en Común
// Descripción: Retorna un array con los elementos en común entre dos arrays (sin repetir).

function elementosEnComun(arr1 = [], arr2 = []) {
  return [];
}

console.log('Ejercicio 7: Elementos en Común')
console.log(elementosEnComun(['a','b'], ['b','c'])) // → ['b']
console.log(elementosEnComun([], [1,2])) // → []
console.log(elementosEnComun([1,2,3], [2,3,4])) // → [2,3]
console.log(elementosEnComun([true], [true, false])) // → [true]

// Ejercicio 8: Mayor número
// Descripción: Retorna el número más grande de un array de números.

function mayorNumero(arr = []) {
  return -1;
}

console.log('Ejercicio 8: Mayor número')
console.log(mayorNumero([-1, -5, -3])) // → -1
console.log(mayorNumero([42])) // → 42
console.log(mayorNumero([1, 5, 3])) // → 5


// Ejercicio 9: Repetir texto
// Descripción: Repite un texto N veces separados por espacio.

function repetirTexto(texto = '', veces = 1) {
  // return Array(veces).fill(texto).join(' ')

  let resultado = ''

  for (let i = 0; i < veces; i++) {
    if (i > 0) {
      resultado = resultado + ' '
    }

    resultado = resultado + texto
  }

  return resultado
}

console.log('Ejercicio 9: Repetir texto')
console.log(repetirTexto('JS', 1)) // → 'JS'
console.log(repetirTexto('Bye', 0)) // → ''
console.log(repetirTexto('Hola', 3)) // → 'Hola Hola Hola'
