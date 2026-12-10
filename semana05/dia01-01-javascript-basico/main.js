console.log('Hola javascript desde main.js')

// COMENTARIO DE UNA LINEA
// 
/* COMENTARIOS DE 
MULTIPLES LINEAS */

// ALGORITMO

// TODO: Cuales son los pasos para preparar un ceviche

// VARIABLES

// Sirven  para guardar valores (numeros, nombres, estado civil, fechas , etc.)

// Crear variables con "let" y "const"

// CONST = un valor fijo

const nombre = "Ruben"
const apellidos = "Zevallos" // no se puede modifcar durante el programa
const edad = 30 //Si es modificable durante el programa

// edad = 25 // ❌ Uncaught TypeError: Assignment to constant variable.
// const hola // ❌ declaracions must be initialized.
// console.log('hola a todos .........')

// LET = un valor que puede cambiar

let puntos = 0
console.log(puntos)

puntos = 10
console.log(puntos)

puntos = puntos + 5
console.log(puntos)

// Regla: Siempre usen const al principio y despues si necesitan cambiar el valor, cámbienlo por let.

// Variables sin valores

let contenido
console.log(contenido) //undefined = sin valores no definido

// Cómo nombrarlas: buenos nnombres

// Reglas:
// 1. Siempre empiezan con letras, _ o $
const precio = 22.90
const _subtotal = 199.90
const $subtotal = 199.90

// 2. No deben contener espacio ni guiones
// const precio total = 222 // ❌
// const precio_total = 222 // ❌

// 3. No debemos usar palabras reservadas
// const let = 999
// const const = 999
// const class = 999
// const void = '999'
const public = 'ola'

// 4. Si distingue mayusculas y minusculas
const miedad = 90
const Miedad = 40

// TIP: Por convencion, los nombres de variables se escriben en cameCase  ( la primera palabra va en minusculas y las demas empiezan con mayuscula) Ejemplo: precioConDescuento o nombreCompleto
// CONSEJO: Eviten poner nombres muy cortos que no expliquen para que sirve la variable

const x = 3.1415 // pi
const p = 34.78 // precioUnitario

// TODO: Crea las variables que faltan y muestra el resultado.

// 1. Una constante con el nombre de un producto.
// 2. Una constante con su precio.
// 3. Una variable "stock" con 10 unidades
// 4. Se venden 3: resta 3 al stock y muestralo.
const producto = "Polo"

// TIPOS DE DATOS

//  Tipos de datos primitivos

// 1. Nombre (numeros)
// Ejemplos: 123, 34.59,, *67

console.log(20)
console.log(typeof 20) // number
console.log(123)
console.log(typeof 123) // number
console.log(34.59)
console.log(typeof 34.59) // number
console.log(-67)
console.log(typeof -67) // number
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)

// 2. String (texto)
console.log("Victor")
console.log(typeof "Victor") // string
console.log('Victor')
console.log(typeof 'Victor') // string

// 3. boolean (verdadero (true) o falso (false))
console.log(true)
console.log(typeof true) // boolean
console.log(false)
console.log(typeof false) // boolean

// 4. undefine, no tiene valor aún y le define el motor de js

let z // Estoy declarando una variable
console.log(z) // undefined

//  5. null, intencionalmente esta vacio
let miVariable = null
console.log(miVariable)

// 6. bigint, son numeros enteros de gran tamaño
const numeroGrande = 12345678901234567890n
console.log(numeroGrande)

// 7. symbol, identificadores unicos
const id = Symbol("id")
const otroid = Symbol("id")

console.log(id === otroid) // false

// Cambiar el tipo de un dato

const cantidad = "3"
const precioUmitario = 20

console.log(cantidad * precioUmitario) // 60 ???
console.log(cantidad + precioUmitario) // 320 ???
console.log(Number(cantidad) + Number(precioUmitario)) // 23
console.log(Number(333))
console.log(typeof Number(333))
console.log(Number(42.5))
console.log(Number(-42.5))
console.log(Number("42 soles")) // NaN - Not a Number

// Operadores matematicos

console.log(1 + 3)
console.log(6 - 5)
console.log(2 * 8)
console.log(2 / 8)
console.log(10 / 2)
console.log(7 % 2) // Residuo
console.log(2 ** 2) // Exponente
console.log(2 ** 4) // Exponente
console.log(Math.pow(3, 2)) // Exponente

// TODO: Ejercicio: Dadas las variables, a con valor 10 y b con valor 3. realiza una operacion que permite obtener el residuo de la division entre a y b. Luego muestra le resultado en consola.

const valorA = 10
const valorB = 3
console.log(valorA % valorB)

// Comparar: === y no ==
// Para saber si dos valores son iguales, y siempre devuelve un boolean(false o tru)
// === (Igualdad estricta): comparar el valor y el tipo de datos
// == (Igualdad debil): convierte los tipos antesde comparar

console.log(5 === 5) // true
console.log(5 === "5") // false

console.log(5 == 5) // true
console.log(5 == "5") // true

const cadena = "Jose"
console.log(cadena === "Jose") // tru


// Concanetacion (unir textos)


