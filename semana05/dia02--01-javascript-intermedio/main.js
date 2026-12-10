console.log('Hola JS.')

// TIPOS DE DATOS PRIMITIVOS (Number, String, boolean, null, undefined, bigInt, Symbol)

// TIPOS DE DATOS NO PRIMITIVOS Arrays(Arreglos), Objects(Objetos), Function, etc.

// ARRAYS

// Un arreglo puede contener elementos de cualquier tipo: Number, String, boolean, null undefined, BigInt, Symbol, Arrays, Objects, Function, Map, Set, etc

// DECLARACIÓN

const arregloVacio = []
const listaDeNumeros = [25, 36, 89, -99, 15.88]
const listaDeVariables = [1, 2, 3, 'Ruben', 'Vilca', 'Codigo', true, null, undefined]

console.log(arregloVacio)
console.log(listaDeNumeros)
console.log(listaDeVariables)

// Acceder por poseción

// Cada elemento en un array tiene una posecion(indice) que empieza en 0:

const frutas = ["manzana", "pera", "uva"]

console.log(frutas[0]) // manzana
console.log(frutas[2]) // uva
console.log(frutas[frutas.length -1]) // uva: el ultimo, sin importar el tamaño del arreglo
console.log(frutas.at(-1)) // uva: at acepta poseciones negativas
console.log(frutas.at(-2)) // pera
console.log(frutas[999]) // undefined



// Lectura de los elementos de un arreglo